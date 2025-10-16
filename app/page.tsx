import Link from 'next/link';

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100">
      <main className="flex flex-col items-center gap-8 px-4 text-center">
        <h1 className="text-5xl font-bold text-gray-900 sm:text-6xl">
          Google Ads Dashboard
        </h1>
        <p className="max-w-2xl text-xl text-gray-600">
          Manage and monitor your Google Ads campaigns with powerful insights
          and analytics.
        </p>
        <div className="flex gap-4">
          <Link
            href="/dashboard"
            className="rounded-lg bg-indigo-600 px-6 py-3 text-white transition-colors hover:bg-indigo-700"
          >
            Go to Dashboard
          </Link>
          <a
            href="https://ads.google.com"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-lg border-2 border-indigo-600 px-6 py-3 text-indigo-600 transition-colors hover:bg-indigo-50"
          >
            Learn More
          </a>
        </div>
      </main>
      <footer className="absolute bottom-4 text-sm text-gray-500">
        &copy; {new Date().getFullYear()} Google Ads Dashboard. All rights
        reserved.
      </footer>
    </div>
  );
}
