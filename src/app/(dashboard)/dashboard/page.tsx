import { createClient } from '@/lib/supabase/server';
import { redirect } from 'next/navigation';

export default async function DashboardPage() {
  const supabase = createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    redirect('/auth/login');
  }

  return (
    <main className="min-h-screen px-6 py-12 max-w-4xl mx-auto">
      <div className="flex items-center justify-between mb-12">
        <h1 className="font-display text-4xl">Dashboard</h1>
        <form action="/auth/signout" method="post">
          <button
            type="submit"
            className="text-sm text-neutral-500 hover:text-neutral-900 transition-colors"
          >
            Log out
          </button>
        </form>
      </div>

      <div className="border border-neutral-200 rounded-xl p-8 text-center">
        <p className="text-neutral-500 mb-2">Logged in as</p>
        <p className="font-medium text-lg">{user.email}</p>
      </div>

      <div className="mt-8 border border-dashed border-neutral-300 rounded-xl p-12 text-center">
        <p className="text-neutral-400 text-sm">
          Your reviews and content will live here. Core features coming next.
        </p>
      </div>
    </main>
  );
}
