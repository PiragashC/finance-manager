# Setup Instructions

Follow these instructions to set up and run the Finance Manager application on your local machine.

---

## 🛠️ Prerequisites

Ensure you have the following installed:
- **Node.js** (v18 or higher recommended)
- **npm** (v9 or higher) or **yarn**
- **MongoDB** (Local instance or [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) account)

---

## 📦 1. Installing Dependencies

You need to install dependencies for both the frontend and the backend.

### Backend
Navigate to the `backend` directory and install the required packages:
```bash
cd backend
npm install
```

### Frontend
Navigate to the `frontend` directory and install the required packages:
```bash
cd frontend
npm install
```

---

## 🗄️ 2. Running Database

The application uses **MongoDB**. You have two options for the database:

### Option A: Use MongoDB Atlas (Cloud)
1. Create a free cluster on [MongoDB Atlas](https://www.mongodb.com/cloud/atlas).
2. Copy the connection string.
3. Update the `MONGODB_URI` in `backend/.env`.

### Option B: Use Local MongoDB
1. Ensure your local MongoDB service is running.
2. Typically, the URI will be `mongodb://localhost:27017/finance-manager`.
3. Update the `MONGODB_URI` in `backend/.env`.

---

## ⚙️ 3. Running the Backend

1. Navigate to the `backend` directory.
2. Ensure the `.env` file is configured with the following:
   ```env
   PORT=5000
   MONGODB_URI=your_mongodb_connection_string
   JWT_SECRET=your_jwt_secret
   JWT_EXPIRE=30d
   ```
3. Start the backend server in development mode:
   ```bash
   npm run dev
   ```
   *The backend will be running at [http://localhost:5000](http://localhost:5000).*

---

## 💻 4. Running the Frontend

1. Navigate to the `frontend` directory.
2. Start the Next.js development server:
   ```bash
   npm run dev
   ```
   *The frontend will be running at [http://localhost:3000](http://localhost:3000).*

---

## 🚦 Quick Start (Summary)

To get everything running quickly, run these commands in separate terminals:

**Terminal 1 (Backend):**
```bash
cd backend && npm install && npm run dev
```

**Terminal 2 (Frontend):**
```bash
cd frontend && npm install && npm run dev
```

---


