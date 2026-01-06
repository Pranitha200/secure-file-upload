// Simple in-memory database for demo purposes
// In production, replace with a real database (PostgreSQL, MongoDB, etc.)
import { User, FileMetadata } from '../types';

// In-memory storage
const users: Map<string, User> = new Map();
const files: Map<string, FileMetadata> = new Map();
const filesByUser: Map<string, string[]> = new Map(); // userId -> fileId[]

export const db = {
  users: {
    create: (user: User): User => {
      users.set(user.id, user);
      return user;
    },
    findByEmail: (email: string): User | undefined => {
      return Array.from(users.values()).find((u) => u.email === email);
    },
    findById: (id: string): User | undefined => {
      return users.get(id);
    },
  },
  files: {
    create: (file: FileMetadata): FileMetadata => {
      files.set(file.id, file);
      
      // Track files by user
      const userFiles = filesByUser.get(file.userId) || [];
      userFiles.push(file.id);
      filesByUser.set(file.userId, userFiles);
      
      return file;
    },
    findById: (id: string): FileMetadata | undefined => {
      return files.get(id);
    },
    findByUserId: (userId: string): FileMetadata[] => {
      const fileIds = filesByUser.get(userId) || [];
      return fileIds.map((id) => files.get(id)!).filter(Boolean);
    },
    delete: (id: string, userId: string): boolean => {
      const file = files.get(id);
      if (!file || file.userId !== userId) {
        return false;
      }
      
      files.delete(id);
      const userFiles = filesByUser.get(userId) || [];
      const index = userFiles.indexOf(id);
      if (index > -1) {
        userFiles.splice(index, 1);
        filesByUser.set(userId, userFiles);
      }
      
      return true;
    },
  },
};

