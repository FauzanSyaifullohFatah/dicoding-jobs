# Dicoding Jobs

A full-stack job vacancy management application built as part of the Dicoding Technical Assessment.

This application enables recruiters to create and manage job vacancies, while allowing job seekers to browse, search, and view vacancy details through a clean and responsive web interface.

---

## 📸 Application Preview

| Dashboard | Vacancies |
|-----------|-----------|
| ![](docs/images/dashboard.png) | ![](docs/images/vacancies.png) |

| Create Vacancy | Detail Vacancy |
|----------------|----------------|
| ![](docs/images/create-vacancy.png) | ![](docs/images/detail-vacancy.png) |

---

## 🚀 Tech Stack

### Frontend

- Next.js 16
- React 19
- TanStack Query
- Axios
- Tiptap Editor
- CSS

### Backend

- Django 6
- Django REST Framework
- SQLite
- django-cors-headers

---

## ✨ Features

### Recruiter

- Create new job vacancies
- Update existing vacancies
- Delete vacancies
- Rich text editor for job descriptions
- Configure salary visibility
- Select employment type
- Set minimum experience
- Configure vacancy expiration date

### Job Seeker

- Browse available vacancies
- Search vacancies by title
- View vacancy details

### Technical Features

- RESTful API built with Django REST Framework
- TanStack Query for server state management
- Axios for API communication
- Responsive user interface
- Unit Testing
- Integration Testing
- End-to-End Testing using Playwright

---

## 📂 Project Structure

```text
dicoding-jobs/
│
├── backend/
├── frontend/
├── docs/
│   └── images/
└── README.md
```

---

## ⚙️ Getting Started

Clone the repository.

```bash
git clone https://github.com/FauzanSyaifullohFatah/dicoding-jobs.git

cd dicoding-jobs
```

Each project contains its own setup guide.

- [Backend Documentation](./backend/README.md)
- [Frontend Documentation](./frontend/README.md)

---

## ▶️ Running the Application

### Backend

```bash
cd backend
```

Follow the instructions in the Backend README.

### Frontend

```bash
cd frontend
```

Follow the instructions in the Frontend README.

---

## 🧪 Testing

This project includes automated testing for both backend and frontend.

### Backend

The backend includes:

- Unit Test
  - Vacancy serializer validation
- Integration Test
  - List Vacancies API
  - Vacancy Detail API
  - Create Vacancy API
  - Update Vacancy API
  - Delete Vacancy API
  - Invalid salary validation

Run all backend tests:

```bash
cd backend

python manage.py test
```

### Frontend

The frontend includes End-to-End testing using Playwright with the following scenarios:

- User opens the vacancies list page
- User searches a vacancy by title
- User views vacancy details

Run all frontend tests:

```bash
cd frontend

npx playwright test
```

---

## ✅ Assessment Requirements

This project fulfills the following technical assessment requirements:

- RESTful API using Django REST Framework
- Create, Read, Update, and Delete (CRUD) Vacancy
- Search Vacancy by Title
- Next.js Frontend Integration
- TanStack Query for data fetching
- Responsive UI implementation
- Unit Testing
- Integration Testing
- End-to-End Testing using Playwright

---

## 📄 License

This project was developed solely for the Dicoding Technical Assessment.