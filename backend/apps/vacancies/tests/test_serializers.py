from datetime import date, timedelta
from django.test import TestCase
from apps.vacancies.serializers import VacancySerializer


class VacancySerializerTest(TestCase):

  def setUp(self):
    self.valid_data = {
      "title": "Frontend Developer",
      "position": "FRONT_END_DEVELOPER",
      "employment_type": "FULL_TIME",
      "hiring_count": 1,
      "expires_at": date.today() + timedelta(days=30),
      "location": "BANDUNG",
      "is_remote": False,
      "description": "Frontend Developer",
      "minimum_salary": 8000000,
      "maximum_salary": 12000000,
      "is_visible_salary": True,
      "minimum_experience": "LESS_THAN_1",
    }
  
  def test_serializer_accepts_valid_data(self):
    serializer = VacancySerializer(data=self.valid_data)

    self.assertTrue(serializer.is_valid(), serializer.errors)