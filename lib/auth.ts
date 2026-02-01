import { cookies } from 'next/headers';
import { query } from './db';
import bcrypt from 'bcryptjs';

const ADMIN_SESSION_KEY = 'admin_session_id';
const SESSION_DURATION = 24 * 60 * 60 * 1000; // 24 hours

export interface AdminUser {
  id: number;
  email: string;
  name: string;
  role: 'admin' | 'user';
}

export async function createAdminSession(userId: number): Promise<string> {
  const sessionId = crypto.randomUUID();
  const expiresAt = new Date(Date.now() + SESSION_DURATION);

  // In production, store session in database
  // For now, we'll use a simple implementation
  const cookieStore = await cookies();
  cookieStore.set(ADMIN_SESSION_KEY, sessionId, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    maxAge: SESSION_DURATION / 1000,
    path: '/admin',
  });

  return sessionId;
}

export async function getAdminSession(): Promise<string | null> {
  const cookieStore = await cookies();
  return cookieStore.get(ADMIN_SESSION_KEY)?.value || null;
}

export async function verifyAdminSession(sessionId: string): Promise<AdminUser | null> {
  // In production, verify session from database
  // For demo, accept any session
  if (sessionId) {
    return {
      id: 1,
      email: 'admin@example.com',
      name: 'Admin',
      role: 'admin',
    };
  }
  return null;
}

export async function destroyAdminSession() {
  const cookieStore = await cookies();
  cookieStore.delete(ADMIN_SESSION_KEY);
}

export async function validateAdminCredentials(email: string, password: string): Promise<AdminUser | null> {
  try {
    // For demo, check against hardcoded admin credentials
    // In production, store admin users in database with proper role management
    if (email === 'admin@example.com' && password === 'admin123') {
      return {
        id: 1,
        email: 'admin@example.com',
        name: 'Admin User',
        role: 'admin',
      };
    }
    return null;
  } catch (error) {
    console.error('Auth validation error:', error);
    return null;
  }
}
