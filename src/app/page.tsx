import Link from 'next/link';

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center px-6">
      <h1 className="font-display text-6xl tracking-tight mb-4">
        Revues
      </h1>
      <p className="text-lg text-neutral-500 mb-8 max-w-md text-center">
        Honest reviews from real people.
      </p>
      <div className="flex gap-4">
        <Link
          href="/auth/login"
          className="px-6 py-3 bg-neutral-900 text-white rounded-lg text-sm font-medium hover:bg-neutral-800 transition-colors"
        >
          Log in
        </Link>
        <Link
          href="/auth/signup"
          className="px-6 py-3 border border-neutral-300 rounded-lg text-sm font-medium hover:bg-neutral-50 transition-colors"
        >
          Sign up
        </Link>
      </div>
    </main>
  );
}
