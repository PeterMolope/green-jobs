import Link from 'next/link'

export default function AccessDeniedPage() {
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center">
      <div className="max-w-md mx-auto text-center">
        <div className="mb-8">
          <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <span className="text-2xl">🚫</span>
          </div>
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Access Denied</h1>
          <p className="text-gray-600 mb-8">
            Very ambitious! You're trying to access a page you are not supposed to enter. 
            How about a job as a hacker?
          </p>
        </div>
        
        <div className="space-y-4">
          <Link href="/" className="block">
            <button className="w-full bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition-colors">
              Return to Homepage
            </button>
          </Link>
          
          <Link href="/jobs" className="block">
            <button className="w-full border border-gray-300 text-gray-700 px-4 py-2 rounded-md hover:bg-gray-50 transition-colors">
              Browse Job Openings
            </button>
          </Link>
          
          <Link href="/login" className="block">
            <button className="w-full border border-gray-300 text-gray-700 px-4 py-2 rounded-md hover:bg-gray-50 transition-colors">
              Sign In with Different Account
            </button>
          </Link>
        </div>
      </div>
    </div>
  )
}
