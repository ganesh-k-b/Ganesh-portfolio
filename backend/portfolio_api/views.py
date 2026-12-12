import logging

from rest_framework import status
from rest_framework.permissions import AllowAny
from rest_framework.response import Response
from rest_framework.throttling import ScopedRateThrottle
from rest_framework.views import APIView

from .serializers import ContactMessageSerializer

logger = logging.getLogger(__name__)

SUCCESS_BODY = {"message": "Thank you! Your message has been sent."}


class ContactCreateView(APIView):
    """POST /api/contact/ : validate and store a contact-form message.

    Only POST is implemented, so there is no way to list or read stored
    messages through the API. Use the Django admin for that.
    """

    authentication_classes = []
    permission_classes = [AllowAny]
    throttle_classes = [ScopedRateThrottle]
    throttle_scope = "contact"

    def post(self, request):
        serializer = ContactMessageSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)

        # Honeypot: pretend success but store nothing.
        if serializer.validated_data.get("website"):
            logger.info("Contact form honeypot triggered; submission discarded.")
            return Response(SUCCESS_BODY, status=status.HTTP_201_CREATED)

        serializer.save()
        return Response(SUCCESS_BODY, status=status.HTTP_201_CREATED)


class HealthCheckView(APIView):
    """GET /api/health/ : lets hosting platforms confirm the app is running."""

    authentication_classes = []
    permission_classes = [AllowAny]

    def get(self, request):
        return Response({"status": "ok"})
