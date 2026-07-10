import { Suspense } from 'react'
import VerifyEmailContent from './VerifyEmailContent'
import Header from '@/components/Header'

export default function VerifyEmailPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <Suspense fallback={
        <div className="max-w-md mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-green-600 mx-auto"></div>
        </div>
      }>
        <VerifyEmailContent />
      </Suspense>
    </div>
  )
}
