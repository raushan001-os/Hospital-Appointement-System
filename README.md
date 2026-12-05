# Hospital Appointment Management System

## 1. Project Introduction

The **Hospital Appointment Management System** (GreenCare Hospital) is a beginner-friendly full-stack web application built using the **MERN Stack** (MongoDB, Express.js, React.js, and Node.js). Designed for a virtual internship submission, it keeps the interface clean, simple, and easy to use while supporting full appointment booking and management workflows backed by MongoDB.

---

## 2. Project Features

- **Home Page**: Displays the hospital name, welcome message, basic hospital details (address, OPD & emergency hours, helpline contact), a **Book Appointment** button, and available doctors.
- **Doctors Directory**: Displays available doctors fetched from MongoDB with Doctor Name, Specialization, Available Days, and Consultation Time, along with a quick **Book Appointment** button for each doctor.
- **Book Appointment Form**: Allows patients to book appointments by entering Patient Name, Age, Gender, Phone Number, Email, Doctor selection, Appointment Date, Appointment Time, and Problem / Reason for Visit.
- **Appointment Management**: Displays all booked appointments in a responsive table with options to:
  - **View** full appointment details in a modal
  - **Edit** appointment details
  - **Delete** an appointment
  - **Change Status** between `Pending`, `Confirmed`, and `Cancelled`
- **Search and Filter**:
  - Search appointments by patient name
  - Filter by doctor
  - Filter by appointment date
  - Filter by status (`Pending`, `Confirmed`, `Cancelled`)
- **Validation**:
  - Prevents booking appointments with missing required fields
  - Validates age (1–120), phone number (10–15 digits), and email format
  - Prevents booking appointments for past dates

---

## 3. Technologies Used

- **Frontend**: React.js (Vite), React Router DOM, Axios, Plain CSS (white background with blue and light green theme)
- **Backend**: Node.js, Express.js
- **Database**: MongoDB with Mongoose ODM

---

## 4. Project Structure

```text
hospital-appointment-system/
├── backend/
│   ├── controllers/
│   │   ├── appointmentController.js
│   │   └── doctorController.js
│   ├── data/
│   │   └── sampleDoctors.js
│   ├── models/
│   │   ├── Appointment.js
│   │   └── Doctor.js
│   ├── routes/
│   │   ├── appointmentRoutes.js
│   │   └── doctorRoutes.js
│   ├── .env
│   ├── .env.example
│   ├── package.json
│   ├── seed.js
│   └── server.js
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── AppointmentFormFields.jsx
│   │   │   ├── DoctorCard.jsx
│   │   │   ├── EditAppointmentModal.jsx
│   │   │   ├── Footer.jsx
│   │   │   ├── Navbar.jsx
│   │   │   └── ViewAppointmentModal.jsx
│   │   ├── pages/
│   │   │   ├── BookAppointmentPage.jsx
│   │   │   ├── DoctorsPage.jsx
│   │   │   ├── HomePage.jsx
│   │   │   └── ManageAppointmentsPage.jsx
│   │   ├── services/
│   │   │   └── api.js
│   │   ├── utils/
│   │   │   └── validation.js
│   │   ├── App.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
└── README.md
```

---

## 5. Installation Instructions

### Prerequisites
- [Node.js](https://nodejs.org/) (v18 or higher recommended)
- [MongoDB](https://www.mongodb.com/) running locally on `127.0.0.1:27017` (or a MongoDB Atlas connection string)

### Step 1: Configure Backend
1. Navigate to the `backend` folder:
   ```bash
   cd backend
   ```
2. Install backend dependencies:
   ```bash
   npm install
   ```
3. Review `.env` (copied from `.env.example` if needed):
   ```env
   PORT=5001
   MONGO_URI=mongodb://127.0.0.1:27017/hospital_appointments
   ```
4. *(Optional)* Manually run the doctor seed script (the server also automatically inserts the 6 sample doctors on first startup if the `doctors` collection is empty):
   ```bash
   npm run seed
   ```

### Step 2: Configure Frontend
1. Open a new terminal and navigate to the `frontend` folder:
   ```bash
   cd frontend
   ```
2. Install frontend dependencies:
   ```bash
   npm install
   ```

---

## 6. How to Run Frontend and Backend

### Start the Backend Server
```bash
cd backend
npm run dev
```
The Express server runs at `http://localhost:5001` (or the `PORT` configured in `.env`).

### Start the Frontend Development Server
```bash
cd frontend
npm run dev
```
Vite serves the React application in your browser (default `http://localhost:5174`, or the next available port printed in the terminal).

---

## 7. API Documentation

Base URL: `http://localhost:5001/api`

### Doctors Endpoints

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/api/doctors` | Fetch all available doctors |
| `POST` | `/api/doctors` | Add a new doctor (`name`, `specialization`, `availableDays`, `availableTime`) |

### Appointments Endpoints

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/api/appointments` | Fetch all appointments. Supports query parameters: `search`, `doctorId`, `date`, `status` |
| `GET` | `/api/appointments/:id` | Fetch a single appointment by MongoDB ID |
| `POST` | `/api/appointments` | Create a new appointment with validation and past-date check |
| `PUT` | `/api/appointments/:id` | Update appointment details or change status (`Pending`, `Confirmed`, `Cancelled`) |
| `DELETE` | `/api/appointments/:id` | Delete an appointment by ID |

### Sample Appointment Request (`POST /api/appointments`)
```json
{
  "patientName": "Rahul Mehta",
  "age": 34,
  "gender": "Male",
  "phone": "9876543210",
  "email": "rahul@example.com",
  "doctorId": "<DOCTOR_OBJECT_ID>",
  "appointmentDate": "2026-12-20",
  "appointmentTime": "10:30",
  "problem": "Persistent headache and mild fever"
}
```

---

## 8. Testing Details

The backend REST API and MongoDB integration were verified against a live MongoDB instance (`hospital_appointments` database) with automated assertions covering:

1. **Sample Doctor Seeding & Retrieval**: Verified `GET /api/doctors` returns 6 seeded sample doctors from MongoDB.
2. **Validation Checks (`400 Bad Request`)**:
   - Missing `patientName` rejected
   - Out-of-range `age` (e.g., `150`) rejected
   - Invalid `phone` (e.g., `12345`) rejected
   - Past `appointmentDate` (e.g., `2020-01-01`) rejected
   - Invalid `POST /api/doctors` payload rejected
3. **Create & Read (`POST /api/appointments`, `GET /api/appointments/:id`)**: Created sample appointments in MongoDB, confirmed default status `Pending`, and retrieved individual populated records.
4. **Update & Status Change (`PUT /api/appointments/:id`)**: Updated appointment time and changed status to `Confirmed`.
5. **Search & Filter (`GET /api/appointments`)**: Tested `search` by patient name, `doctorId` filter, `date` filter, and `status` filter.
6. **Delete (`DELETE /api/appointments/:id`)**: Deleted test records and verified subsequent `GET` returns `404 Not Found`.
7. **Frontend Build**: Verified `npm run build` in `frontend/` compiles cleanly with Vite (`0` build errors) and the dev server responds with HTTP `200`.

---

## 9. Screenshots Section

Add screenshots of the running application here for your virtual internship submission:

- **Home Page**: `![Home Page](./screenshots/home.png)`
- **Doctors Section**: `![Doctors Page](./screenshots/doctors.png)`
- **Book Appointment Form**: `![Book Appointment](./screenshots/book-appointment.png)`
- **Manage Appointments Table & Filters**: `![Manage Appointments](./screenshots/manage-appointments.png)`
