# Secure File Upload System

A full-stack secure file upload application built with React, TypeScript, Vite, Node.js, and Express.

## Features

- 🔐 **Authentication**: JWT-based user authentication with secure password hashing
- 📤 **File Upload**: Drag-and-drop file upload with progress tracking
- ✅ **File Validation**: File type and size validation on both client and server
- 📋 **File Management**: View, download, and delete uploaded files
- 🔒 **Security**: Rate limiting, CORS protection, secure file storage
- 🎨 **Modern UI**: Responsive design with Tailwind CSS

## Project Structure

```
secure-file-upload/
├── frontend/          # React + TypeScript + Vite frontend
└── backend/           # Node.js + Express + TypeScript backend
```

## Prerequisites

- Node.js (v18 or higher)
- npm or yarn

## Setup Instructions

### Backend Setup

1. Navigate to the backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file (copy from `env.example`):
```bash
cp env.example .env
```

4. Update the `.env` file with your configuration:
```env
PORT=5000
JWT_SECRET=your-secret-key-change-in-production-use-strong-random-string
JWT_EXPIRES_IN=7d
UPLOAD_DIR=./uploads
MAX_FILE_SIZE=10485760
ALLOWED_FILE_TYPES=image/jpeg,image/png,image/gif,application/pdf,text/plain,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document
CORS_ORIGIN=http://localhost:3000
```

5. Start the development server:
```bash
npm run dev
```

The backend will run on `http://localhost:5000`

### Frontend Setup

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

The frontend will run on `http://localhost:3000`

## Usage

1. Start both the backend and frontend servers
2. Open your browser and navigate to `http://localhost:3000`
3. Register a new account or login
4. Upload files by dragging and dropping or clicking to select
5. View, download, or delete your uploaded files

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login user

### File Upload
- `POST /api/upload` - Upload a file (requires authentication)

### File Management
- `GET /api/files` - Get all files for authenticated user
- `GET /api/files/:id/download` - Download a file
- `DELETE /api/files/:id` - Delete a file

## Security Features

- JWT authentication with secure token storage
- Bcrypt password hashing
- File type validation (whitelist approach)
- File size limits
- Rate limiting on upload and auth endpoints
- Helmet.js for security headers
- CORS configuration
- Secure filename generation (UUIDs)

## Technologies Used

### Frontend
- React 18
- TypeScript
- Vite
- React Router
- Axios
- React Hook Form
- Tailwind CSS

### Backend
- Node.js
- Express
- TypeScript
- Multer (file upload)
- JWT (authentication)
- Bcrypt (password hashing)
- Helmet (security)
- Express Rate Limit

## Development

### Backend Scripts
- `npm run dev` - Start development server with hot reload
- `npm run build` - Build for production
- `npm start` - Start production server

### Frontend Scripts
- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build

## Notes

- The backend uses an in-memory database for demo purposes. For production, replace with a real database (PostgreSQL, MongoDB, etc.)
- Uploaded files are stored in the `uploads/` directory
- The JWT secret should be changed to a strong random string in production

## License

MIT

