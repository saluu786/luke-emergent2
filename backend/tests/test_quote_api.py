"""Backend API tests for Carpet & Lino Fitted by A.Moffat"""
import os
import pytest
import requests

BASE_URL = os.environ.get("REACT_APP_BACKEND_URL") or "https://flooring-mobile.preview.emergentagent.com"
BASE_URL = BASE_URL.rstrip("/")
API = f"{BASE_URL}/api"


@pytest.fixture(scope="module")
def client():
    s = requests.Session()
    s.headers.update({"Content-Type": "application/json"})
    return s


# -------- Health --------
class TestHealth:
    def test_health(self, client):
        r = client.get(f"{API}/health", timeout=15)
        assert r.status_code == 200
        data = r.json()
        assert data.get("status") == "ok"
        assert "time" in data

    def test_root(self, client):
        r = client.get(f"{API}/", timeout=15)
        assert r.status_code == 200
        assert "message" in r.json()


# -------- Quote --------
class TestQuoteCreate:
    def test_post_quote_minimal_required(self, client):
        payload = {"name": "TEST_John Smith", "phone": "07956000111"}
        r = client.post(f"{API}/quote", json=payload, timeout=15)
        assert r.status_code == 200, r.text
        data = r.json()
        assert data["name"] == payload["name"]
        assert data["phone"] == payload["phone"]
        assert "id" in data and isinstance(data["id"], str) and len(data["id"]) > 0
        assert "created_at" in data
        assert data.get("status") == "new"

    def test_post_quote_full_payload(self, client):
        payload = {
            "name": "TEST_Jane Doe",
            "phone": "+447956115049",
            "email": "test+jane@example.com",
            "postcode": "DH1 1AA",
            "property_type": "Home",
            "service": "Carpets",
            "message": "Living room and stairs",
        }
        r = client.post(f"{API}/quote", json=payload, timeout=15)
        assert r.status_code == 200, r.text
        data = r.json()
        for k in ["name", "phone", "email", "postcode", "property_type", "service", "message"]:
            assert data[k] == payload[k]

    def test_post_quote_missing_name(self, client):
        r = client.post(f"{API}/quote", json={"phone": "07956000111"}, timeout=15)
        assert r.status_code == 422

    def test_post_quote_missing_phone(self, client):
        r = client.post(f"{API}/quote", json={"name": "TEST_Bob"}, timeout=15)
        assert r.status_code == 422

    def test_post_quote_empty_name(self, client):
        r = client.post(f"{API}/quote", json={"name": "", "phone": "07956000111"}, timeout=15)
        assert r.status_code == 422

    def test_post_quote_invalid_email(self, client):
        payload = {"name": "TEST_X", "phone": "07956000111", "email": "not-an-email"}
        r = client.post(f"{API}/quote", json=payload, timeout=15)
        assert r.status_code == 422

    def test_post_quote_null_optional_fields(self, client):
        payload = {
            "name": "TEST_NullOpts",
            "phone": "07956000111",
            "email": None,
            "postcode": None,
            "property_type": None,
            "service": None,
            "message": None,
        }
        r = client.post(f"{API}/quote", json=payload, timeout=15)
        assert r.status_code == 200, r.text


class TestQuotesList:
    def test_get_quotes_returns_list(self, client):
        # seed one entry first
        client.post(f"{API}/quote", json={"name": "TEST_ListCheck", "phone": "07956000999"}, timeout=15)
        r = client.get(f"{API}/quotes", timeout=15)
        assert r.status_code == 200
        data = r.json()
        assert isinstance(data, list)
        assert len(data) >= 1
        # validate _id not leaked
        for item in data[:5]:
            assert "_id" not in item
            assert "id" in item
            assert "name" in item

    def test_get_quotes_sorted_newest_first(self, client):
        import time
        # create two with a small gap
        client.post(f"{API}/quote", json={"name": "TEST_SortA", "phone": "07956001000"}, timeout=15)
        time.sleep(1)
        r2 = client.post(f"{API}/quote", json={"name": "TEST_SortB", "phone": "07956001001"}, timeout=15)
        assert r2.status_code == 200
        last_id = r2.json()["id"]
        r = client.get(f"{API}/quotes", timeout=15)
        assert r.status_code == 200
        data = r.json()
        # first item should be most recent
        assert data[0]["id"] == last_id
