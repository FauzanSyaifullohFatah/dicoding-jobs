from django.urls import path
from .views import (
  VacancyChoicesAPIView,
  VacancyListCreateAPIView,
  VacancyRetrieveUpdateDestroyAPIView
)

urlpatterns = [
  path("vacancies/", VacancyListCreateAPIView.as_view(), name="vacancy-list-create"),
  path("vacancies/choices/", VacancyChoicesAPIView.as_view(), name="vacancy-choices"),
  path("vacancies/<int:pk>/", VacancyRetrieveUpdateDestroyAPIView.as_view(), name="vacancy-detail"),
]