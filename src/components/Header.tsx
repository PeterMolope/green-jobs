'use client'

import Link from 'next/link'
import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { useSession, signIn, signOut } from 'next-auth/react'

export default function Header() {
  const { data: session, status } = useSession()
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center">
            <Link href="/" className="text-2xl font-bold text-green-600" style={{ fontFamily: 'var(--font-geostar)' }}>
              Green Jobs
            </Link>
          </div>

          <nav className="hidden md:flex space-x-8">
            <Link href="/" className="text-gray-700 hover:text-green-600 transition-colors">
              Home
            </Link>
            <Link href="/jobs" className="text-gray-700 hover:text-green-600 transition-colors">
              Browse Jobs
            </Link>
            <Link href="/faqs" className="text-gray-700 hover:text-green-600 transition-colors">
              FAQs
            </Link>
            <Link href="/cv-tips" className="text-gray-700 hover:text-green-600 transition-colors">
              CV Tips
            </Link>
            <Link href="/about-us" className="text-gray-700 hover:text-green-600 transition-colors">
              About Us
            </Link>
            <Link href="/contact" className="text-gray-700 hover:text-green-600 transition-colors">
              Contact Us
            </Link>
            {session && (
              <Link href="/saved-jobs" className="text-gray-700 hover:text-green-600 transition-colors">
                Saved Jobs
              </Link>
            )}
            {session && session.user?.role === 'ADMIN' && (
              <Link href="/admin" className="text-gray-700 hover:text-green-600 transition-colors">
                Admin
              </Link>
            )}
          </nav>

          <div className="flex items-center space-x-4">
            {status === 'loading' ? (
              <div className="w-8 h-8 rounded-full bg-gray-200 animate-pulse"></div>
            ) : session ? (
              <div className="flex items-center space-x-3">
                {session.user?.image && (
                  <img
                    src={session.user.image}
                    alt={session.user?.name || ''}
                    className="w-8 h-8 rounded-full"
                  />
                )}
                <span className="text-sm text-gray-700">{session.user?.name}</span>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => signOut()}
                >
                  Sign Out
                </Button>
              </div>
            ) : (
              <div className="flex space-x-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => signIn()}
                >
                  Sign In
                </Button>
                <Link href="/register">
                  <Button
                    size="sm"
                  >
                    Get Started
                  </Button>
                </Link>
              </div>
            )}

            <button
              className="md:hidden p-2"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              <div className="w-6 h-6 flex flex-col justify-center space-y-1">
                <div className="w-full h-0.5 bg-gray-600"></div>
                <div className="w-full h-0.5 bg-gray-600"></div>
                <div className="w-full h-0.5 bg-gray-600"></div>
              </div>
            </button>
          </div>
        </div>

        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-gray-200">
            <nav className="flex flex-col space-y-3">
              <Link href="/" className="text-gray-700 hover:text-green-600">
                Home
              </Link>
              <Link href="/jobs" className="text-gray-700 hover:text-green-600">
                Browse Jobs
              </Link>
              <Link href="/faqs" className="text-gray-700 hover:text-green-600">
                FAQs
              </Link>
              <Link href="/cv-tips" className="text-gray-700 hover:text-green-600">
                CV Tips
              </Link>
              <Link href="/about-us" className="text-gray-700 hover:text-green-600">
                About Us
              </Link>
              <Link href="/contact" className="text-gray-700 hover:text-green-600">
                Contact Us
              </Link>
              {session && (
                <Link href="/saved-jobs" className="text-gray-700 hover:text-green-600">
                  Saved Jobs
                </Link>
              )}
              {session && session.user?.role === 'ADMIN' && (
                <Link href="/admin" className="text-gray-700 hover:text-green-600">
                  Admin
                </Link>
              )}
            </nav>
          </div>
        )}
      </div>
    </header>
  )
}
