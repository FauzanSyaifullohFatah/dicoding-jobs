from django.db import models

class EmploymentPositionChoices(models.TextChoices):
  FULL_STACK_DEVELOPER = "FULL_STACK_DEVELOPER", "Full-Stack Developer"
  FRONT_END_DEVELOPER = "FRONT_END_DEVELOPER", "Front-End Developer"
  BACK_END_DEVELOPER = "BACK_END_DEVELOPER", "Back-End Developer"

class EmploymentTypeChoices(models.TextChoices):
  FULL_TIME = "FULL_TIME", "Full-Time"
  PART_TIME = "PART_TIME", "Part-Time"
  CONTRACT = "CONTRACT", "Kontrak"
  INTERN = "INTERN", "Intern"

class EmploymentLocationChoices(models.TextChoices):
  JAKARTA = "JAKARTA", "Jakarta"
  BANDUNG = "BANDUNG", "Bandung"
  YOGYAKARTA = "YOGYAKARTA", "Yogyakarta"
  SURABAYA = "SURABAYA", "Surabaya"
  SEMARANG = "SEMARANG", "Semarang"
  MALANG = "MALANG", "Malang"
  DENPASAR = "DENPASAR", "Denpasar"
  MEDAN = "MEDAN", "Medan"
  MAKASSAR = "MAKASSAR", "Makassar"
  BALIKPAPAN = "BALIKPAPAN", "Balikpapan"
  BATAM = "BATAM", "Batam"
  SINGAPORE = "SINGAPORE", "Singapore"
  KUALA_LUMPUR = "KUALA_LUMPUR", "Kuala Lumpur"

class EmploymentMinimumExperienceChoices(models.TextChoices):
  LESS_THAN_1 = "LESS_THAN_1", "Kurang dari 1 tahun"
  ONE_TO_THREE = "ONE_TO_THREE", "1-3 tahun"
  FOUR_TO_FIVE = "FOUR_TO_FIVE", "4-5 tahun"
  SIX_TO_TEN = "SIX_TO_TEN", "6-10 tahun"
  TEN_PLUS = "TEN_PLUS", "Lebih dari 10 tahun"
