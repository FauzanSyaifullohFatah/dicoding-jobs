from rest_framework import generics
from rest_framework.response import Response
from rest_framework.views import APIView

from .models import (
  Vacancy,
  EmploymentMinimumExperienceChoices,
  EmploymentLocationChoices,
  EmploymentTypeChoices,
  EmploymentPositionChoices
)

from .serializers import VacancySerializer

class VacancyListCreateAPIView(generics.ListCreateAPIView):
  queryset = Vacancy.objects.all()
  serializer_class = VacancySerializer

class VacancyRetrieveUpdateDestroyAPIView(generics.RetrieveUpdateDestroyAPIView):
  queryset = Vacancy.objects.all()
  serializer_class = VacancySerializer

class VacancyChoicesAPIView(APIView):
  @staticmethod
  def format_choices(choices):
    return [
      {
        "value": value,
        "label": label,
      }
      for value, label in choices
    ]
  
  def get(self, request):
    return Response({
      "positions": self.format_choices(EmploymentPositionChoices.choices),
      "employment_types": self.format_choices(EmploymentTypeChoices.choices),
      "locations": self.format_choices(EmploymentLocationChoices.choices),
      "minimum_experiences": self.format_choices(EmploymentMinimumExperienceChoices.choices),
    })