export interface User {
  id: string;
  email: string;
  password: string;
  createdAt: Date;
}

export interface FileMetadata {
  id: string;
  filename: string;
  originalName: string;
  size: number;
  mimeType: string;
  uploadedAt: Date;
  userId: string;
}

export interface AuthRequest extends Express.Request {
  user?: {
    id: string;
    email: string;
  };
}

