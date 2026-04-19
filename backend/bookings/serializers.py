from rest_framework import serializers
from .models import BookingRequest
from providers.serializers import ProviderNestedSerializer

class BookingRequestSerializer(serializers.ModelSerializer):
    provider = ProviderNestedSerializer(read_only=True)
    
    class Meta:
        model = BookingRequest
        fields = ['id', 'customer_name', 'customer_phone', 'service', 'provider', 'description', 'status', 'amount', 'paid', 'scheduled_at', 'created_at']
    
    def create(self, validated_data):
        # Allow provider to be set during creation if passed
        provider_id = self.context.get('request').data.get('provider')
        if provider_id:
            validated_data['provider_id'] = provider_id
        return super().create(validated_data)
