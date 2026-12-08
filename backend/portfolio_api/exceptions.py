import logging

from rest_framework.response import Response
from rest_framework.views import exception_handler

logger = logging.getLogger(__name__)


def api_exception_handler(exc, context):
    """Always answer API errors with JSON.

    DRF's own errors (validation, throttling, wrong method...) keep their
    standard shape. Anything unexpected is logged on the server and returned
    as a generic message so no internal details leak to the client.
    """
    response = exception_handler(exc, context)
    if response is not None:
        return response

    logger.exception("Unhandled error in API view", exc_info=exc)
    return Response(
        {"detail": "Something went wrong on the server. Please try again later."},
        status=500,
    )
