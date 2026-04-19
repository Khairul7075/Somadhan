from rest_framework import viewsets
from .models import BookingRequest
from .serializers import BookingRequestSerializer

class BookingRequestViewSet(viewsets.ModelViewSet):
    queryset = BookingRequest.objects.all()
    serializer_class = BookingRequestSerializer
