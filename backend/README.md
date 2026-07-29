# Dicoding Jobs Backend

Backend service for Dicoding Jobs built with **Django** and **Django REST Framework**. It provides a RESTful API for managing job vacancies, including CRUD operations, validation, and automated testing.

---

## 🚀 Tech Stack

- Python 3.12+
- Django 6
- Django REST Framework
- SQLite
- django-cors-headers
- python-dotenv

---

## 📋 Requirements

- Python 3.12 or later
- pip

---

## ⚙️ Installation

Navigate to the backend directory.

```bash
cd backend
```

Create a virtual environment.

```bash
python -m venv venv
```

Activate the virtual environment.

### macOS / Linux

```bash
source venv/bin/activate
```

### Windows

```bash
venv\Scripts\activate
```

Install the project dependencies.

```bash
pip install -r requirements.txt
```

---

## 🔐 Environment Variables

Create a `.env` file in the project root if needed.

Example:

```env
SECRET_KEY=your-secret-key
DEBUG=True
```

---

## 🗄️ Database Setup

Apply database migrations.

```bash
python manage.py migrate
```

Load the sample vacancy data.

```bash
python manage.py loaddata fixtures/vacancies.json
```

---

## ▶️ Run Development Server

Start the Django development server.

```bash
python manage.py runserver
```

The API will be available at:

```
http://127.0.0.1:8000
```

---

## 🌐 API Endpoints

| Method | Endpoint | Description |
|---------|----------|-------------|
| GET | `/api/vacancies/` | Retrieve all vacancies |
| GET | `/api/vacancies/<id>/` | Retrieve vacancy details |
| POST | `/api/vacancies/` | Create a new vacancy |
| PUT | `/api/vacancies/<id>/` | Update an existing vacancy |
| DELETE | `/api/vacancies/<id>/` | Delete a vacancy |
| GET | `/api/vacancies/choices/` | Retrieve available form choices |

---

## ✅ Validation

The API includes basic request validation using Django REST Framework serializers.

Implemented validation includes:

- Required field validation
- Salary range validation (`minimum_salary` must not exceed `maximum_salary`)
- Serializer-level validation

---

## 🧪 Testing

The backend includes both **Unit Tests** and **Integration Tests**.

### Unit Tests

Unit tests verify serializer validation logic.

Current coverage includes:

- Vacancy serializer accepts valid data
- Vacancy validation logic

### Integration Tests

Integration tests verify API behavior against the database.

Covered scenarios:

- Retrieve vacancy list
- Retrieve vacancy details
- Create a vacancy
- Update a vacancy
- Delete a vacancy
- Reject invalid salary input

Run all backend tests:

```bash
python manage.py test
```

---

## 📂 Project Structure

```text
backend/
│
├── apps/
│   └── vacancies/
│       ├── models.py
│       ├── serializers.py
│       ├── views.py
│       ├── urls.py
│       └── tests/
│           ├── test_serializers.py
│           └── test_views.py
│
├── config/
├── fixtures/
├── manage.py
├── requirements.txt
└── README.md
```