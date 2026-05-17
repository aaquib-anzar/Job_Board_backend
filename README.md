# 💼 Job Board — Backend

RESTful API for the Job Board platform. Handles authentication for employers and job seekers, job posting, and application management with resume upload to Cloudinary.

🔗 **Frontend Repo:** [Job_Board_frontend](https://github.com/aaquib-anzar/Job_Board_frontend)

---

## 🚀 Features

- Separate JWT authentication for employers and job seekers
- Google OAuth login support
- Forgot/reset password via email
- Job posting and management for employers
- Job application with resume upload to Cloudinary
- Application status management

---

## 🛠️ Tech Stack

- **Runtime:** Node.js
- **Framework:** Express
- **Database:** MongoDB + Mongoose
- **Auth:** JWT + Google OAuth
- **File Upload:** Multer + Cloudinary
- **Email:** Nodemailer
- **Deployment:** Render

---

## 📁 Project Structure
├── controllers/      # Route handlers
├── middlewares/      # Auth and upload middleware
├── models/           # Mongoose models
├── routes/           # API routes
├── utils/            # Utility functions (token, email, cloudinary)
├── config/           # Environment config and validation
└── index.js          # Entry point

---

## 🔌 API Endpoints

### Auth `/api/auth`

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | `/signup` | ❌ | Register a new user |
| POST | `/signin` | ❌ | Login with email and password |
| POST | `/google-login` | ❌ | Login with Google OAuth |
| GET | `/profile` | ✅ | Get current user profile |
| GET | `/logout` | ❌ | Logout user |
| PUT | `/update-profile` | ✅ | Update user profile |
| POST | `/forgot-password` | ❌ | Send password reset email |
| POST | `/reset-password/:token` | ❌ | Reset password with token |

### Jobs `/api/job`

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | `/createjob` | ✅ | Create a new job posting |
| GET | `/getjobs` | ❌ | Get all jobs with search, filter and pagination |
| GET | `/getjob/:id` | ❌ | Get a single job by ID |
| GET | `/postedjobs` | ✅ | Get jobs posted by current employer |
| PUT | `/updatejob/:id` | ✅ | Update a job posting |
| DELETE | `/deletejob/:id` | ✅ | Delete a job posting |

### Applications `/api/applications`

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | `/apply/:jobid` | ✅ | Apply to a job with resume upload |
| GET | `/myjobs` | ✅ | Get all jobs applied by current user |
| GET | `/job/:jobId` | ✅ | Get all applications for a job |
| PUT | `/updatestatus/:applicationId` | ✅ | Update application status |
| DELETE | `/delete/:applicationId` | ✅ | Delete an application |

---

## ⚙️ Getting Started

### 1. Clone the repository
```bash
git clone https://github.com/aaquib-anzar/Job_Board_backend.git
cd Job_Board_backend
```

### 2. Install dependencies
```bash
npm install
```

### 3. Create .env file
---

## 🔌 API Endpoints

### Auth `/api/auth`

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | `/signup` | ❌ | Register a new user |
| POST | `/signin` | ❌ | Login with email and password |
| POST | `/google-login` | ❌ | Login with Google OAuth |
| GET | `/profile` | ✅ | Get current user profile |
| GET | `/logout` | ❌ | Logout user |
| PUT | `/update-profile` | ✅ | Update user profile |
| POST | `/forgot-password` | ❌ | Send password reset email |
| POST | `/reset-password/:token` | ❌ | Reset password with token |

### Jobs `/api/job`

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | `/createjob` | ✅ | Create a new job posting |
| GET | `/getjobs` | ❌ | Get all jobs with search, filter and pagination |
| GET | `/getjob/:id` | ❌ | Get a single job by ID |
| GET | `/postedjobs` | ✅ | Get jobs posted by current employer |
| PUT | `/updatejob/:id` | ✅ | Update a job posting |
| DELETE | `/deletejob/:id` | ✅ | Delete a job posting |

### Applications `/api/applications`

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | `/apply/:jobid` | ✅ | Apply to a job with resume upload |
| GET | `/myjobs` | ✅ | Get all jobs applied by current user |
| GET | `/job/:jobId` | ✅ | Get all applications for a job |
| PUT | `/updatestatus/:applicationId` | ✅ | Update application status |
| DELETE | `/delete/:applicationId` | ✅ | Delete an application |

---

## ⚙️ Getting Started

### 1. Clone the repository
```bash
git clone https://github.com/aaquib-anzar/Job_Board_backend.git
cd Job_Board_backend
```

### 2. Install dependencies
```bash
npm install
```

### 3. Create .env file
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
EMAIL_USER=your_gmail_address
EMAIL_PASSWORD=your_gmail_app_password
CLOUDINARY_CLOUD_NAME=your_cloudinary_cloud_name
CLOUDINARY_API_KEY=your_cloudinary_api_key
CLOUDINARY_API_SECRET=your_cloudinary_api_secret
GOOGLE_CLIENT_ID=your_google_client_id
BASE_URL=your_frontend_url

### 4. Start the server
```bash
npm start
```

---

## 👨‍💻 Author

**Aaquib Anzar**
- Portfolio: [aaquib.vercel.app](https://aaquib.vercel.app)
- GitHub: [@aaquib-anzar](https://github.com/aaquib-anzar)
- LinkedIn: [aaquib-anzar](https://linkedin.com/in/aaquib-anzar-519771170)
