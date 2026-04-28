import { Metadata } from 'next'
import Header from '@/components/Header'

export const metadata: Metadata = {
  title: 'About Us - Green Jobs',
  description: 'Learn about Green Jobs - South Africa\'s premier job board platform',
}

export default function AboutUs() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="bg-white rounded-lg shadow-sm p-8">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold text-gray-900 mb-4">About Green Jobs</h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Connecting South African talent with opportunity through modern job discovery
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12 mb-12">
            <div>
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">Our Mission</h2>
              <p className="text-gray-600 mb-4">
                Green Jobs is dedicated to bridging the gap between talented job seekers and 
                reputable employers across South Africa. We believe everyone deserves access to quality 
                employment opportunities, and we're committed to making the job search process 
                simple, transparent, and effective.
              </p>
              <p className="text-gray-600">
                Our platform serves as a centralized hub where job seekers can discover 
                opportunities from various industries, while employers can reach qualified candidates 
                efficiently.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">What We Do</h2>
              <p className="text-gray-600 mb-4">
                Green Jobs is a job board aggregator that brings together job listings from 
                multiple sources, making it easier for job seekers to find relevant opportunities 
                in one convenient location.
              </p>
              <div className="bg-green-50 border-l-4 border-green-400 p-4 mb-4">
                <p className="text-green-800">
                  <strong>Important:</strong> We are not a recruitment agency. 
                  We do not collect CVs or participate in hiring decisions. 
                  All applications are made directly to the hiring companies.
                </p>
              </div>
            </div>
          </div>

          <div className="mb-12">
            <h2 className="text-2xl font-semibold text-gray-900 mb-6">Our Services</h2>
            <div className="grid md:grid-cols-3 gap-8">
              <div className="bg-gray-50 p-6 rounded-lg">
                <h3 className="text-lg font-medium text-gray-900 mb-3">For Job Seekers</h3>
                <ul className="space-y-2 text-gray-600">
                  <li>• Browse comprehensive job listings</li>
                  <li>• Filter by category, location, and job type</li>
                  <li>• Search for specific positions or companies</li>
                  <li>• Apply directly to company websites</li>
                  <li>• Save and track interesting opportunities</li>
                </ul>
              </div>

              <div className="bg-gray-50 p-6 rounded-lg">
                <h3 className="text-lg font-medium text-gray-900 mb-3">For Employers</h3>
                <ul className="space-y-2 text-gray-600">
                  <li>• Post job openings to reach qualified candidates</li>
                  <li>• Manage job listings efficiently</li>
                  <li>• Increase visibility of opportunities</li>
                  <li>• Connect with South African talent</li>
                  <li>• Promote company brand and culture</li>
                </ul>
              </div>

              <div className="bg-gray-50 p-6 rounded-lg">
                <h3 className="text-lg font-medium text-gray-900 mb-3">Platform Features</h3>
                <ul className="space-y-2 text-gray-600">
                  <li>• User-friendly interface</li>
                  <li>• Mobile-responsive design</li>
                  <li>• Advanced search and filtering</li>
                  <li>• Real-time job updates</li>
                  <li>• Secure authentication system</li>
                </ul>
              </div>
            </div>
          </div>

          <div className="mb-12">
            <h2 className="text-2xl font-semibold text-gray-900 mb-6">Why Choose Green Jobs?</h2>
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-lg font-medium text-gray-900 mb-3">For Job Seekers</h3>
                <ul className="space-y-3 text-gray-600">
                  <li className="flex items-start">
                    <span className="text-green-600 mr-2">✓</span>
                    <span>One platform for multiple job sources</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-green-600 mr-2">✓</span>
                    <span>Easy-to-use search and filters</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-green-600 mr-2">✓</span>
                    <span>Apply directly to company websites</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-green-600 mr-2">✓</span>
                    <span>No CV collection - privacy focused</span>
                  </li>
                </ul>
              </div>

              <div>
                <h3 className="text-lg font-medium text-gray-900 mb-3">For Employers</h3>
                <ul className="space-y-3 text-gray-600">
                  <li className="flex items-start">
                    <span className="text-green-600 mr-2">✓</span>
                    <span>Reach qualified South African candidates</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-green-600 mr-2">✓</span>
                    <span>Easy job posting and management</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-green-600 mr-2">✓</span>
                    <span>Increased visibility for opportunities</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-green-600 mr-2">✓</span>
                    <span>Cost-effective recruitment solution</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <div className="mb-12">
            <h2 className="text-2xl font-semibold text-gray-900 mb-6">Our Technology</h2>
            <div className="bg-blue-50 border-l-4 border-blue-400 p-6 mb-6">
              <p className="text-blue-800">
                <strong>Built with Modern Tools:</strong> Our platform leverages cutting-edge 
                technology including Next.js 16, React 19, TypeScript, Prisma ORM, and Tailwind CSS 
                to deliver a fast, secure, and user-friendly experience.
              </p>
            </div>
            <div className="grid md:grid-cols-3 gap-6 text-center">
              <div className="bg-white p-4 rounded-lg border border-gray-200">
                <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-3">
                  <span className="text-green-600 text-xl">⚡</span>
                </div>
                <h4 className="font-medium text-gray-900 mb-2">Fast Performance</h4>
                <p className="text-sm text-gray-600">Optimized for speed and efficiency</p>
              </div>

              <div className="bg-white p-4 rounded-lg border border-gray-200">
                <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-3">
                  <span className="text-green-600 text-xl">🔒</span>
                </div>
                <h4 className="font-medium text-gray-900 mb-2">Secure Platform</h4>
                <p className="text-sm text-gray-600">Protected authentication and data privacy</p>
              </div>

              <div className="bg-white p-4 rounded-lg border border-gray-200">
                <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-3">
                  <span className="text-green-600 text-xl">📱</span>
                </div>
                <h4 className="font-medium text-gray-900 mb-2">Mobile Friendly</h4>
                <p className="text-sm text-gray-600">Responsive design for all devices</p>
              </div>
            </div>
          </div>

          <div className="mb-12">
            <h2 className="text-2xl font-semibold text-gray-900 mb-6">Our Commitment</h2>
            <div className="space-y-4">
              <div className="bg-green-50 p-4 rounded-lg">
                <h3 className="text-lg font-medium text-green-800 mb-2">Transparency</h3>
                <p className="text-gray-600">
                  We believe in complete transparency about our role as a job board aggregator. 
                  We clearly communicate that we do not collect CVs and all applications 
                  happen directly on company websites.
                </p>
              </div>

              <div className="bg-green-50 p-4 rounded-lg">
                <h3 className="text-lg font-medium text-green-800 mb-2">Privacy First</h3>
                <p className="text-gray-600">
                  Your privacy is our priority. We implement robust security measures 
                  and never collect more information than necessary for our service to function.
                </p>
              </div>

              <div className="bg-green-50 p-4 rounded-lg">
                <h3 className="text-lg font-medium text-green-800 mb-2">Quality Focus</h3>
                <p className="text-gray-600">
                  We strive to provide accurate, up-to-date job listings and a seamless 
                  user experience that makes job searching effective and enjoyable.
                </p>
              </div>
            </div>
          </div>

          <div className="mb-12">
            <h2 className="text-2xl font-semibold text-gray-900 mb-6">Contact Information</h2>
            <div className="bg-gray-50 p-6 rounded-lg">
              <div className="text-center">
                <p className="text-gray-600 mb-4">
                  Have questions or feedback? We'd love to hear from you!
                </p>
                <div className="space-y-2">
                  <p className="text-gray-600">
                    <strong>Email:</strong> <a href="mailto:ptrmolope+greenjobs@gmail.com" className="text-green-600 hover:text-green-700">ptrmolope+greenjobs@gmail.com</a>
                  </p>
                  <p className="text-gray-600">
                    <strong>Platform:</strong> <a href="https://green-jobs-a75e.onrender.com" className="text-green-600 hover:text-green-700">green-jobs-a75e.onrender.com</a>
                  </p>
                </div>
              </div>
            </div>

          <div className="mb-8">
            <div className="bg-blue-50 border-l-4 border-blue-400 p-4">
              <p className="text-blue-800">
                <strong>Platform Disclaimer:</strong> Green Jobs is a job board aggregator, not a recruitment agency. 
                We do not collect CVs, conduct interviews, or participate in hiring decisions. 
                We simply provide a platform for job discovery and direct applications to hiring companies.
              </p>
            </div>
          </div>
        </div>
      </div>
      </main>

      
    </div>
  )
}
