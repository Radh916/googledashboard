import Link from 'next/link';

export default function Dashboard() {
  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow">
        <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
            <Link
              href="/"
              className="text-sm text-indigo-600 hover:text-indigo-700"
            >
              Back to Home
            </Link>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          <div className="rounded-lg bg-white p-6 shadow">
            <h2 className="mb-2 text-xl font-semibold text-gray-900">
              Campaigns
            </h2>
            <p className="text-3xl font-bold text-indigo-600">0</p>
            <p className="mt-2 text-sm text-gray-600">Active campaigns</p>
          </div>

          <div className="rounded-lg bg-white p-6 shadow">
            <h2 className="mb-2 text-xl font-semibold text-gray-900">
              Impressions
            </h2>
            <p className="text-3xl font-bold text-indigo-600">0</p>
            <p className="mt-2 text-sm text-gray-600">Total impressions</p>
          </div>

          <div className="rounded-lg bg-white p-6 shadow">
            <h2 className="mb-2 text-xl font-semibold text-gray-900">Clicks</h2>
            <p className="text-3xl font-bold text-indigo-600">0</p>
            <p className="mt-2 text-sm text-gray-600">Total clicks</p>
          </div>
        </div>

        <div className="mt-8 rounded-lg bg-white p-6 shadow">
          <h2 className="mb-4 text-xl font-semibold text-gray-900">
            Getting Started
          </h2>
          <p className="text-gray-600">
            Connect your Google Ads account to start viewing your campaign data
            and analytics.
          </p>
          <button className="mt-4 rounded-lg bg-indigo-600 px-4 py-2 text-white transition-colors hover:bg-indigo-700">
            Connect Google Ads
          </button>
        </div>
      </main>
    </div>
  );
}
