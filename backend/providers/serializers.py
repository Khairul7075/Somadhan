from rest_framework import serializers
from .models import ServiceCategory, ServiceProvider


class CategoryNestedSerializer(serializers.ModelSerializer):
    class Meta:
        model = ServiceCategory
        fields = ["id", "name"]


class ProviderNestedSerializer(serializers.ModelSerializer):
    class Meta:
        model = ServiceProvider
        fields = ["id", "name", "phone", "location", "skills", "verified"]


class ServiceProviderSerializer(serializers.ModelSerializer):
    category = CategoryNestedSerializer(read_only=True)

    class Meta:
        model = ServiceProvider
        fields = ["id", "name", "phone", "location", "skills", "verified", "category"]


class ServiceCategorySerializer(serializers.ModelSerializer):
    providers = ProviderNestedSerializer(source='serviceprovider_set', many=True, read_only=True)

    class Meta:
        model = ServiceCategory
        fields = ["id", "name", "providers"]
