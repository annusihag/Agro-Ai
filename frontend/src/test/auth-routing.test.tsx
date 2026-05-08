import type { ContextType } from "react";
import { fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import LoginPage from "@/features/auth/LoginPage";
import SignupPage from "@/features/auth/SignupPage";
import { AuthContext } from "@/features/auth/auth-context";
import type { AuthResponse, AuthUser } from "@/types/api";
import ProtectedRoute from "@/routes/ProtectedRoute";
import RoleRoute from "@/routes/RoleRoute";

const baseUser: AuthUser = {
  id: 1,
  full_name: "Test User",
  email: "user@example.com",
  role: "user",
  created_at: "2026-04-19T00:00:00Z",
};

type AuthValue = NonNullable<ContextType<typeof AuthContext>>;

function createAuthValue(overrides: Partial<AuthValue> = {}): AuthValue {
  const defaultResponse: AuthResponse = {
    access_token: "token",
    token_type: "bearer",
    user: baseUser,
  };

  return {
    user: null,
    token: null,
    isInitializing: false,
    login: vi.fn().mockResolvedValue(defaultResponse),
    signup: vi.fn().mockResolvedValue(defaultResponse),
    logout: vi.fn(),
    ...overrides,
  };
}

describe("auth forms", () => {
  it("validates the login form", async () => {
    const authValue = createAuthValue();

    render(
      <AuthContext.Provider value={authValue}>
        <MemoryRouter initialEntries={["/login"]}>
          <Routes>
            <Route path="/login" element={<LoginPage />} />
          </Routes>
        </MemoryRouter>
      </AuthContext.Provider>,
    );

    fireEvent.click(screen.getByRole("button", { name: "Login" }));

    expect(await screen.findByText("Enter a valid email address")).toBeInTheDocument();
    expect(await screen.findByText("Password must be at least 6 characters")).toBeInTheDocument();
    expect(authValue.login).not.toHaveBeenCalled();
  });

  it("validates password confirmation on signup", async () => {
    const authValue = createAuthValue();

    render(
      <AuthContext.Provider value={authValue}>
        <MemoryRouter initialEntries={["/signup"]}>
          <Routes>
            <Route path="/signup" element={<SignupPage />} />
          </Routes>
        </MemoryRouter>
      </AuthContext.Provider>,
    );

    fireEvent.change(screen.getByPlaceholderText("Ravi Kumar"), { target: { value: "Farmer One" } });
    fireEvent.change(screen.getByPlaceholderText("farmer@example.com"), { target: { value: "farmer@example.com" } });
    fireEvent.change(screen.getByPlaceholderText("Create a password"), { target: { value: "password1" } });
    fireEvent.change(screen.getByPlaceholderText("Repeat password"), { target: { value: "password2" } });
    fireEvent.click(screen.getByRole("button", { name: "Create Account" }));

    expect(await screen.findByText("Passwords do not match")).toBeInTheDocument();
    expect(authValue.signup).not.toHaveBeenCalled();
  });
});

describe("route protection", () => {
  it.each(["/dashboard", "/disease-detection", "/fertilizer"])("redirects %s to login when logged out", (path) => {
    const authValue = createAuthValue();

    render(
      <AuthContext.Provider value={authValue}>
        <MemoryRouter initialEntries={[path]}>
          <Routes>
            <Route path="/login" element={<div>login page</div>} />
            <Route element={<ProtectedRoute />}>
              <Route path="/dashboard" element={<div>dashboard page</div>} />
              <Route path="/disease-detection" element={<div>disease page</div>} />
              <Route path="/fertilizer" element={<div>fertilizer page</div>} />
              <Route element={<RoleRoute allowedRole="admin" />}>
                <Route path="/admin" element={<div>admin page</div>} />
              </Route>
            </Route>
          </Routes>
        </MemoryRouter>
      </AuthContext.Provider>,
    );

    expect(screen.getByText("login page")).toBeInTheDocument();
  });

  it("redirects a normal user away from the admin route", () => {
    const authValue = createAuthValue({
      user: baseUser,
      token: "token",
    });

    render(
      <AuthContext.Provider value={authValue}>
        <MemoryRouter initialEntries={["/admin"]}>
          <Routes>
            <Route path="/login" element={<div>login page</div>} />
            <Route element={<ProtectedRoute />}>
              <Route path="/dashboard" element={<div>dashboard page</div>} />
              <Route element={<RoleRoute allowedRole="admin" />}>
                <Route path="/admin" element={<div>admin page</div>} />
              </Route>
            </Route>
          </Routes>
        </MemoryRouter>
      </AuthContext.Provider>,
    );

    expect(screen.getByText("dashboard page")).toBeInTheDocument();
  });
});
