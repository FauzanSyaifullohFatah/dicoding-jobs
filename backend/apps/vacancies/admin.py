from django.contrib import admin
from .models import Vacancy

@admin.register(Vacancy)
class VacancyAdmin(admin.ModelAdmin):
  list_display = (
    "title",
    "position",
    "employment_type",
    "location",
    "expires_at",
    "created_at",
  )

  search_fields = (
    "title",
    "location",
  )

  list_filter = (
    "employment_type",
    "is_remote",
  )

  ordering = ("-created_at",)