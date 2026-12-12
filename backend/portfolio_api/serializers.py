from rest_framework import serializers

from .models import ContactMessage


class ContactMessageSerializer(serializers.ModelSerializer):
    """Validates and saves a contact-form submission.

    `website` is a honeypot: it is hidden from real visitors in the frontend,
    so only bots tend to fill it in. It is never stored.
    """

    website = serializers.CharField(
        required=False, allow_blank=True, write_only=True, max_length=200
    )

    class Meta:
        model = ContactMessage
        fields = ["name", "email", "subject", "message", "website"]
        extra_kwargs = {
            "name": {"min_length": 2, "max_length": 80},
            "email": {"max_length": 254},
            "subject": {"min_length": 3, "max_length": 120},
            "message": {"min_length": 10, "max_length": 2000},
        }

    def create(self, validated_data):
        validated_data.pop("website", None)
        return super().create(validated_data)
