from django.db import models

class ServiceCategory(models.Model):
    name = models.CharField(max_length=100)

    def __str__(self):
        return self.name

class ServiceProvider(models.Model):
    name = models.CharField(max_length=100)
    phone = models.CharField(max_length=15)
    category = models.ForeignKey(ServiceCategory, on_delete=models.CASCADE)
    location = models.CharField(max_length=100)
    skills = models.TextField()
    verified = models.BooleanField(default=False)

    def __str__(self):
        return self.name
