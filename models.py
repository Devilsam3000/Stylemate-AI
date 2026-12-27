from django.db import models
class WardrobeItem(models.Model):
    name = models.CharField(max_length=120)
    category = models.CharField(max_length=60)
    color = models.CharField(max_length=40, blank=True)
    created_at = models.DateTimeField(auto_now_add=True)
    def __str__(self): return self.name
