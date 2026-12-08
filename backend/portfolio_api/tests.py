"""Tests for the contact API.

Run from the backend folder (activate your virtual environment first):

    python manage.py test

If you do not have MySQL available yet, run them on SQLite instead:

    DB_ENGINE=sqlite python manage.py test          (macOS / Linux)
    $env:DB_ENGINE="sqlite"; python manage.py test  (Windows PowerShell)
"""
from unittest import mock

from django.conf import settings
from django.core.cache import cache
from django.test import override_settings
from django.urls import reverse
from rest_framework.test import APITestCase
from rest_framework.throttling import ScopedRateThrottle

from .models import ContactMessage

VALID_PAYLOAD = {
    "name": "Asha Raman",
    "email": "asha@example.com",
    "subject": "Internship opportunity",
    "message": "Hello Ganesh, we would like to talk to you about a trainee role.",
}


class ContactApiTests(APITestCase):
    def setUp(self):
        # Throttle counters live in the cache; start every test from zero.
        cache.clear()
        self.url = reverse("contact-create")

    def test_valid_submission_is_saved(self):
        response = self.client.post(self.url, VALID_PAYLOAD, format="json")

        self.assertEqual(response.status_code, 201)
        self.assertIn("message", response.json())
        self.assertEqual(ContactMessage.objects.count(), 1)
        saved = ContactMessage.objects.get()
        self.assertEqual(saved.name, "Asha Raman")
        self.assertEqual(saved.email, "asha@example.com")
        self.assertIsNotNone(saved.created_at)

    def test_whitespace_is_trimmed(self):
        payload = {**VALID_PAYLOAD, "name": "   Asha Raman   "}
        self.client.post(self.url, payload, format="json")
        self.assertEqual(ContactMessage.objects.get().name, "Asha Raman")

    def test_missing_fields_are_rejected(self):
        response = self.client.post(self.url, {}, format="json")

        self.assertEqual(response.status_code, 400)
        body = response.json()
        for field in ("name", "email", "subject", "message"):
            self.assertIn(field, body)
        self.assertEqual(ContactMessage.objects.count(), 0)

    def test_invalid_email_is_rejected(self):
        payload = {**VALID_PAYLOAD, "email": "not-an-email"}
        response = self.client.post(self.url, payload, format="json")

        self.assertEqual(response.status_code, 400)
        self.assertIn("email", response.json())
        self.assertEqual(ContactMessage.objects.count(), 0)

    def test_short_message_is_rejected(self):
        payload = {**VALID_PAYLOAD, "message": "Hi"}
        response = self.client.post(self.url, payload, format="json")

        self.assertEqual(response.status_code, 400)
        self.assertIn("message", response.json())

    def test_overlong_message_is_rejected(self):
        payload = {**VALID_PAYLOAD, "message": "x" * 2001}
        response = self.client.post(self.url, payload, format="json")

        self.assertEqual(response.status_code, 400)
        self.assertIn("message", response.json())

    def test_honeypot_submission_is_discarded(self):
        payload = {**VALID_PAYLOAD, "website": "http://spam.example"}
        response = self.client.post(self.url, payload, format="json")

        # Looks like success to the bot, but nothing is stored.
        self.assertEqual(response.status_code, 201)
        self.assertEqual(ContactMessage.objects.count(), 0)

    def test_contact_messages_cannot_be_read_through_the_api(self):
        self.client.post(self.url, VALID_PAYLOAD, format="json")

        self.assertEqual(self.client.get(self.url).status_code, 405)
        self.assertEqual(self.client.get("/api/messages/").status_code, 404)
        self.assertEqual(self.client.get("/api/contact/1/").status_code, 404)

    def test_non_json_body_is_rejected(self):
        response = self.client.post(
            self.url, "name=Asha", content_type="application/x-www-form-urlencoded"
        )
        self.assertEqual(response.status_code, 415)
        self.assertEqual(ContactMessage.objects.count(), 0)

    def test_throttle_limits_repeated_submissions(self):
        with mock.patch.object(
            ScopedRateThrottle, "THROTTLE_RATES", {"contact": "2/min"}
        ):
            first = self.client.post(self.url, VALID_PAYLOAD, format="json")
            second = self.client.post(self.url, VALID_PAYLOAD, format="json")
            third = self.client.post(self.url, VALID_PAYLOAD, format="json")

        self.assertEqual(first.status_code, 201)
        self.assertEqual(second.status_code, 201)
        self.assertEqual(third.status_code, 429)
        self.assertEqual(ContactMessage.objects.count(), 2)

    def test_health_endpoint(self):
        response = self.client.get(reverse("health"))
        self.assertEqual(response.status_code, 200)
        self.assertEqual(response.json(), {"status": "ok"})


class AdminAccessTests(APITestCase):
    def test_admin_requires_login(self):
        base = f"/{settings.ADMIN_URL}"
        response = self.client.get(f"{base}portfolio_api/contactmessage/")
        self.assertEqual(response.status_code, 302)
        self.assertIn(f"{base}login/", response["Location"])


@override_settings(CORS_ALLOWED_ORIGINS=["https://portfolio.example.com"])
class CorsTests(APITestCase):
    def test_allowed_origin_receives_cors_header(self):
        response = self.client.options(
            "/api/contact/",
            HTTP_ORIGIN="https://portfolio.example.com",
            HTTP_ACCESS_CONTROL_REQUEST_METHOD="POST",
        )
        self.assertEqual(
            response.headers.get("Access-Control-Allow-Origin"),
            "https://portfolio.example.com",
        )

    def test_unknown_origin_gets_no_cors_header(self):
        response = self.client.options(
            "/api/contact/",
            HTTP_ORIGIN="https://evil.example.com",
            HTTP_ACCESS_CONTROL_REQUEST_METHOD="POST",
        )
        self.assertIsNone(response.headers.get("Access-Control-Allow-Origin"))
