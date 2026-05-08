def signup_and_get_token(client, email: str = "farmer@example.com") -> str:
    response = client.post(
        "/api/auth/signup",
        json={
            "full_name": "Farmer One",
            "email": email,
            "password": "Password1",
        },
    )
    assert response.status_code == 201
    return response.json()["access_token"]


def test_signup_creates_user_and_returns_token(client):
    response = client.post(
        "/api/auth/signup",
        json={
            "full_name": "Farmer One",
            "email": "farmer@example.com",
            "password": "Password1",
        },
    )

    assert response.status_code == 201
    payload = response.json()
    assert payload["access_token"]
    assert payload["user"]["email"] == "farmer@example.com"
    assert payload["user"]["role"] == "user"


def test_login_returns_token_for_valid_credentials(client):
    signup_and_get_token(client)

    response = client.post(
        "/api/auth/login",
        json={
            "email": "farmer@example.com",
            "password": "Password1",
        },
    )

    assert response.status_code == 200
    assert response.json()["access_token"]


def test_protected_endpoint_rejects_missing_token(client):
    response = client.get("/api/dashboard/summary")
    assert response.status_code == 401


def test_admin_summary_rejects_normal_user(client):
    token = signup_and_get_token(client)

    response = client.get("/api/admin/summary", headers={"Authorization": f"Bearer {token}"})
    assert response.status_code == 403


def test_disease_predict_saves_request_even_when_model_is_not_trained(client):
    token = signup_and_get_token(client)

    response = client.post(
        "/api/disease/predict",
        headers={"Authorization": f"Bearer {token}"},
        data={"crop_name": "Tomato"},
        files={"file": ("leaf.jpg", b"fake-image-content", "image/jpeg")},
    )

    assert response.status_code == 200
    payload = response.json()
    assert payload["crop_name"] == "Tomato"
    assert payload["model_ready"] is False
    assert payload["predicted_disease"] is None


def test_fertilizer_recommendation_persists_request_when_model_is_not_trained(client):
    token = signup_and_get_token(client)

    response = client.post(
        "/api/fertilizer/recommend",
        headers={"Authorization": f"Bearer {token}"},
        json={
            "crop_name": "Rice",
            "soil_type": "Loamy",
            "nitrogen": 10,
            "phosphorus": 15,
            "potassium": 12,
            "temperature": 29,
            "humidity": 65,
            "ph": 6.8,
        },
    )

    assert response.status_code == 200
    payload = response.json()
    assert payload["crop_name"] == "Rice"
    assert payload["model_ready"] is False
    assert payload["recommended_fertilizer"] is None
