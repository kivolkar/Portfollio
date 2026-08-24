'use server';

import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000';

export async function loginAction(prevState: any, formData: FormData) {
  const username = formData.get('username') as string;
  const password = formData.get('password') as string;

  if (!username || !password) {
    return { error: 'Username and password are required' };
  }

  try {
    const response = await fetch(`${API_URL}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, password }),
    });

    if (!response.ok) {
      const errorData = await response.json();
      return { error: errorData.message || 'Invalid credentials' };
    }

    const data = await response.json();
    
    if (data.access_token) {
      cookies().set('admin_token', data.access_token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'lax',
        path: '/',
        maxAge: 60 * 60 * 6, // 6 hours
      });
      
      return { success: true };
    }
    
    return { error: 'Authentication failed: No token received' };
  } catch (error) {
    return { error: 'Network error. Backend might be down.' };
  }
}

export async function logoutAction() {
  cookies().delete('admin_token');
  redirect('/admin/login');
}
