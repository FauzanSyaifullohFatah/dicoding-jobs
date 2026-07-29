from datetime import date, timedelta

from django.urls import reverse
from rest_framework import status
from rest_framework.test import APITestCase

from apps.vacancies.models import Vacancy

class VacancyApiTest(APITestCase):
  def setUp(self):
    self.list_url = reverse("vacancy-list-create")
    
    self.vacancy = Vacancy.objects.create(
      title="Frontend Developer",
      position="FRONT_END_DEVELOPER",
      employment_type="FULL_TIME",
      hiring_count=1,
      expires_at=date.today() + timedelta(days=30),
      location="BANDUNG",
      is_remote=False,
      description="Frontend Developer",
      minimum_salary=8000000,
      maximum_salary=12000000,
      is_visible_salary=True,
      minimum_experience="LESS_THAN_1",
    )
    
    self.detail_url = reverse("vacancy-detail", kwargs={"pk": self.vacancy.pk})
    
    self.valid_data = {
      "title": "Backend Developer",
      "position": "BACK_END_DEVELOPER",
      "employment_type": "FULL_TIME",
      "hiring_count": 2,
      "expires_at": str(date.today() + timedelta(days=30)),
      "location": "BANDUNG",
      "is_remote": True,
      "description": "Backend Developer",
      "minimum_salary": 9000000,
      "maximum_salary": 15000000,
      "is_visible_salary": True,
      "minimum_experience": "LESS_THAN_1",
    }
    
  def test_get_vacancy_list(self):
    response = self.client.get(self.list_url)

    self.assertEqual(response.status_code, status.HTTP_200_OK)
    self.assertEqual(len(response.data), 1)

  def test_get_vacancy_detail(self):
    response = self.client.get(self.detail_url)

    self.assertEqual(response.status_code, status.HTTP_200_OK)
    self.assertEqual(response.data["title"], self.vacancy.title)
    
  def test_create_vacancy(self):
    response = self.client.post(
      self.list_url,
      self.valid_data,
      format="json",
    )
      
    self.assertEqual(response.status_code, status.HTTP_201_CREATED)
    self.assertEqual(Vacancy.objects.count(), 2)

  def test_update_vacancy(self):
    update_data = self.valid_data.copy()
    update_data["title"] = "Senior Backend Developer"
      
    response = self.client.put(
      self.detail_url,
      update_data,
      format="json",
    )
      
    self.assertEqual(response.status_code, status.HTTP_200_OK)
      
    self.vacancy.refresh_from_db()
    self.assertEqual(
      self.vacancy.title,
      "Senior Backend Developer",
    )
      
  def test_delete_vacancy(self):
    response = self.client.delete(self.detail_url)
      
    self.assertEqual(response.status_code, status.HTTP_204_NO_CONTENT)
    self.assertEqual(Vacancy.objects.count(), 0)
    
  def test_create_vacancy_with_invalid_salary(self):
    invalid_data = self.valid_data.copy()
    invalid_data["minimum_salary"] = 20000000
    invalid_data["maximum_salary"] = 10000000

    response = self.client.post(
      self.list_url,
      invalid_data,
      format="json",
    )

    self.assertEqual(
      response.status_code,
      status.HTTP_400_BAD_REQUEST,
    )