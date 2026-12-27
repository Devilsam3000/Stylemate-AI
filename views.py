from rest_framework import generics
from .models import WardrobeItem
from .serializers import WardrobeItemSerializer
class WardrobeListCreateView(generics.ListCreateAPIView):
    queryset = WardrobeItem.objects.order_by('-created_at')
    serializer_class = WardrobeItemSerializer
