import Link from 'next/link';

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <main className="flex flex-col items-center gap-8 p-8 text-center">
        <h1 className="text-5xl font-bold text-gray-900">
          Google Ads Dashboard
        </h1>
        <p className="text-xl text-gray-600 max-w-2xl">
          Manage and monitor your Google Ads campaigns with powerful analytics
          and insights.
        </p>
        <div className="flex gap-4 mt-4">
          <Link
            href="/dashboard"
            className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-semibold"
          >
            Go to Dashboard
          </Link>
          <a
            href="https://ads.google.com"
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-3 bg-white text-blue-600 border-2 border-blue-600 rounded-lg hover:bg-blue-50 transition-colors font-semibold"
          >
            Google Ads
          </a>
        </div>
      </main>
      <footer className="absolute bottom-8 text-gray-500 text-sm">
        <p>Built with Next.js 14 and Tailwind CSS</p>
      </footer>
    </div>
  );
}
