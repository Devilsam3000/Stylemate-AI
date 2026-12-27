from django.urls import path
from .views import WardrobeListCreateView
urlpatterns = [path('wardrobe/', WardrobeListCreateView.as_view(), name='wardrobe-list-create')]
