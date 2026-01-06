import jwt from 'jsonwebtoken';
import { v4 as uuidv4 } from 'uuid';
import { config } from '../config/config';
import { hashPassword, comparePassword } from '../utils/crypto';
import { db } from '../config/database';
import { User } from '../types';

export interface AuthResult {
  token: string;
  user: {
    id: string;
    email: string;
  };
}

export const authService = {
  register: async (email: string, password: string): Promise<AuthResult> => {
    // Check if user exists
    const existingUser = db.users.findByEmail(email);
    if (existingUser) {
      throw new Error('User already exists');
    }

    // Hash password
    const hashedPassword = await hashPassword(password);

    // Create user
    const user: User = {
      id: uuidv4(),
      email,
      password: hashedPassword,
      createdAt: new Date(),
    };

    db.users.create(user);

    // Generate JWT
    const token = jwt.sign(
      { id: user.id, email: user.email },
      config.jwt.secret,
      { expiresIn: config.jwt.expiresIn }
    );

    return {
      token,
      user: {
        id: user.id,
        email: user.email,
      },
    };
  },

  login: async (email: string, password: string): Promise<AuthResult> => {
    // Find user
    const user = db.users.findByEmail(email);
    if (!user) {
      throw new Error('Invalid credentials');
    }

    // Verify password
    const isValid = await comparePassword(password, user.password);
    if (!isValid) {
      throw new Error('Invalid credentials');
    }

    // Generate JWT
    const token = jwt.sign(
      { id: user.id, email: user.email },
      config.jwt.secret,
      { expiresIn: config.jwt.expiresIn }
    );

    return {
      token,
      user: {
        id: user.id,
        email: user.email,
      },
    };
  },

  verifyToken: (token: string): { id: string; email: string } => {
    try {
      const decoded = jwt.verify(token, config.jwt.secret) as {
        id: string;
        email: string;
      };
      return decoded;
    } catch (error) {
      throw new Error('Invalid token');
    }
  },
};

