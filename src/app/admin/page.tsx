
import { redirect } from 'next/navigation'

export default function AdminPage() {
  // The layout will handle the redirect to either login or dashboard
  // but we can add a fallback redirect here just in case.
  redirect('/admin/dashboard');
}
