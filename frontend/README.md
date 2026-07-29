# Dicoding Jobs Frontend

Frontend application for Dicoding Jobs built with **Next.js**. It provides an intuitive interface for recruiters to manage job vacancies and for job seekers to browse, search, and view vacancy details.

---

## 🚀 Tech Stack

- Next.js 16
- React 19
- TanStack Query
- Axios
- Tiptap
- CSS

---

## 📋 Requirements

- Node.js 20 or later
- npm

---

## ⚙️ Installation

Navigate to the frontend directory.

```bash
cd frontend
```

Install all project dependencies.

```bash
npm install
```

---

## ▶️ Run Development Server

Start the development server.

```bash
npm run dev
```

The application will be available at:

```
http://localhost:3000
```

---

## 📦 Build for Production

Build the application.

```bash
npm run build
```

Start the production server.

```bash
npm run start
```

---

## 📄 Pages

- Dashboard
- Vacancies
- Vacancy Detail
- Create Vacancy
- Edit Vacancy

---

## ✨ Features

- Browse available vacancies
- Search vacancies by title
- View vacancy details
- Create new vacancies
- Update existing vacancies
- Delete vacancies
- Rich Text Editor using Tiptap
- TanStack Query for server state management
- Axios for API communication
- Responsive user interface

---

## 🧪 End-to-End Testing

The frontend uses **Playwright** for end-to-end testing.

Implemented test scenarios include:

- User opens the vacancies list page
- User searches a vacancy by title
- User views vacancy details

Run all end-to-end tests:

```bash
npx playwright test
```

---

## 📂 Project Structure

```text
frontend/
│
├── public/
├── src/
│   ├── app/
│   ├── components/
│   ├── hooks/
│   ├── lib/
│   ├── providers/
│   ├── services/
│   ├── styles/
│   └── utils/
│
├── package.json
└── README.md
```