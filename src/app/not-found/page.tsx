import Link from 'next/link'

export default function NotFoundPage() {
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center">
      <div className="max-w-md mx-auto text-center">
        <div className="mb-8">
          <div className="w-16 h-16 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <span className="text-2xl">🔍</span>
          </div>
          <h1 className="text-2xl font-bold text-gray-900 mb-4">404 - Page Not Found</h1>
          <p className="text-gray-600 mb-8">
            This page has vanished into thin air, much like your hopes of finding it here.
            Maybe it never existed? Maybe it's a ghost page?
          </p>
        </div>
        
        <div className="space-y-4">
          <Link href="/" className="block">
            <button className="w-full bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition-colors">
              Return to Reality (Homepage)
            </button>
          </Link>
          
          <Link href="/jobs" className="block">
            <button className="w-full border border-gray-300 text-gray-700 px-4 py-2 rounded-md hover:bg-gray-50 transition-colors">
              Browse Existing Jobs
            </button>
          </Link>
          
          <Link href="/login" className="block">
            <button className="w-full border border-gray-300 text-gray-700 px-4 py-2 rounded-md hover:bg-gray-50 transition-colors">
              Sign In and Try Again
            </button>
          </Link>
        </div>
      </div>
    </div>
  )
}
