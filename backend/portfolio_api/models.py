from django.db import models


class ContactMessage(models.Model):
    """A message submitted through the portfolio contact form.

    Rows are written by the public contact endpoint and read only by the site
    owner through the Django admin. They are never exposed through the API.
    """

    name = models.CharField(max_length=80)
    email = models.EmailField(max_length=254)
    subject = models.CharField(max_length=120)
    message = models.TextField(max_length=2000)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ["-created_at"]
        verbose_name = "contact message"
        verbose_name_plural = "contact messages"

    def __str__(self) -> str:
        return f"{self.subject} - {self.name} <{self.email}>"
