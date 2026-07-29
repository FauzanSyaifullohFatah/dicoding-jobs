from datetime import date

from rest_framework import serializers

from .models import Vacancy


class VacancySerializer(serializers.ModelSerializer):
  location_label = serializers.CharField(
    source="get_location_display",
    read_only=True,
  )
  employment_type_label = serializers.CharField(
    source="get_employment_type_display",
    read_only=True,
  )
  minimum_experience_label = serializers.CharField(
    source="get_minimum_experience_display",
    read_only=True,
  )

  class Meta:
    model = Vacancy
    fields = "__all__"
    read_only_fields = ("created_at", "updated_at")

  def validate(self, attrs):
    minimum_salary = attrs.get(
      "minimum_salary",
      getattr(self.instance, "minimum_salary", None),
    )
    maximum_salary = attrs.get(
      "maximum_salary",
      getattr(self.instance, "maximum_salary", None),
    )

    if (
      minimum_salary is not None
      and maximum_salary is not None
      and minimum_salary > maximum_salary
    ):
      raise serializers.ValidationError(
        {
          "maximum_salary": (
            "Maximum salary must be greater than or equal to minimum salary."
          )
        }
      )
      
    return attrs

  def validate_expires_at(self, value):
    if value < date.today():
      raise serializers.ValidationError(
        "Expiration date cannot be in the past."
      )

    return value