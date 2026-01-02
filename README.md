# Mini CRM - Lead Tracker

A lead management system with a Kanban board interface. Drag and drop leads between different status columns to track your sales pipeline.

## Features

- User authentication (Register/Login)
- Kanban board with 5 status columns (New, Contacted, Qualified, Won, Lost)
- Drag and drop leads between columns
- Create, edit, and delete leads
- Search and filter leads
- Responsive design

## Tech Stack

**Frontend:** React, Vite, Bootstrap, React DnD  
**Backend:** Node.js, Express, PostgreSQL  
**Authentication:** JWT

## Installation

### 1. Clone the repository
```bash
git clone https://github.com/PranavsinhRajput/mini-crm-project.git
cd mini-crm-project
```

### 2. Setup Backend
```bash
cd backend
npm install
```

Create `.env` file:
```env
PORT=5000
DATABASE_URL=postgresql://postgres:password@localhost:5432/mini_crm
JWT_SECRET=your_secret_key
JWT_EXPIRE=7d
```

Create database and run schema:
```bash
psql -U postgres
CREATE DATABASE mini_crm;
\q

psql -U postgres -d mini_crm -f database/schema.sql
```

Start backend:
```bash
npm start
```

### 3. Setup Frontend
```bash
cd frontend
npm install
```

Create `.env` file:
```env
VITE_API_URL=http://localhost:5000/api
```

Start frontend:
```bash
npm run dev
```

## Usage

1. Open `http://localhost:3000` in your browser
2. Register a new account
3. Login with your credentials
4. Create leads and drag them between columns
5. Use search and filters to manage your leads

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user

### Leads (Protected)
- `GET /api/leads` - Get all leads
- `POST /api/leads` - Create lead
- `PUT /api/leads/:id` - Update lead
- `PATCH /api/leads/:id/status` - Update lead status
- `DELETE /api/leads/:id` - Delete lead

## Project Structure
```
mini-crm-project/
├── backend/          # Node.js API
├── frontend/         # React application
└── README.md
```
