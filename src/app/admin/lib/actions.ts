
'use server'

import { cookies } from 'next/headers'
import { redirect } from 'next/navigation'
import { ADMIN_COOKIE_NAME, ADMIN_PASSWORD } from './cookies'


export async function handleLogin(formData: FormData) {
  const password = formData.get('password')

  if (password === ADMIN_PASSWORD) {
    cookies().set(ADMIN_COOKIE_NAME, 'true', {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      maxAge: 60 * 60 * 24 * 7, // 1 week
      path: '/',
    })
    return { success: true };
  } else {
    return { success: false, error: 'Invalid password.' }
  }
}
