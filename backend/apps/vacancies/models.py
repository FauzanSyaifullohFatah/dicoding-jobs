from django.db import models
from .choices import (
  EmploymentPositionChoices,
  EmploymentTypeChoices,
  EmploymentLocationChoices,
  EmploymentMinimumExperienceChoices,
)

class Vacancy(models.Model):
  title = models.CharField(max_length=255)
  position = models.CharField(
    max_length=50,
    choices=EmploymentPositionChoices.choices
  )
  employment_type = models.CharField(
    max_length=50,
    choices=EmploymentTypeChoices.choices
  )
  
  hiring_count = models.PositiveIntegerField()
  expires_at = models.DateField()
  
  location = models.CharField(
    max_length=50,
    choices=EmploymentLocationChoices.choices
  )
  is_remote = models.BooleanField()
  
  description = models.TextField()
  
  minimum_salary = models.PositiveIntegerField()
  maximum_salary = models.IntegerField(
    null=True,
    blank=True,
  )
  is_visible_salary = models.BooleanField(default=False)
  
  minimum_experience = models.CharField(
    max_length=50,
    choices=EmploymentMinimumExperienceChoices.choices
  )
  
  created_at = models.DateTimeField(auto_now_add=True)
  updated_at = models.DateTimeField(auto_now=True)
  
  class Meta:
    db_table = "vacancies"
    ordering = ["-created_at"]