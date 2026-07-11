import { Metadata } from 'next'
import Header from '@/components/Header'
import Footer from '@/components/Footer'

export const metadata: Metadata = {
  title: 'Terms of Service - Green Jobs',
  description: 'Terms of service for Green Jobs job board platform',
}

export default function TermsOfService() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="bg-white rounded-lg shadow-sm p-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-8">Terms of Service</h1>
          
          <div className="prose prose-lg max-w-none">
            <p className="text-gray-600 mb-6">
              <strong>Last updated:</strong> {new Date().toLocaleDateString()}
            </p>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">Agreement to Terms</h2>
              <p className="text-gray-600 mb-4">
                By accessing and using Green Jobs, you agree to be bound by these Terms of Service. 
                If you do not agree to these terms, please do not use our platform.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">Platform Description</h2>
              <p className="text-gray-600 mb-4">
                Green Jobs is a job board platform that aggregates and displays job listings from various sources. 
                We are not a recruitment agency, employer, or job placement service.
              </p>
              <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 mb-4">
                <p className="text-yellow-800">
                  <strong>Important:</strong> Green Jobs does not collect CVs, conduct interviews, or participate in hiring decisions. 
                  We simply provide a platform for job discovery.
                </p>
              </div>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">User Responsibilities</h2>
              <p className="text-gray-600 mb-4">As a user of Green Jobs, you agree to:</p>
              <ul className="list-disc pl-6 text-gray-600 mb-4">
                <li>Provide accurate information when creating an account</li>
                <li>Use the platform for legitimate job-seeking purposes</li>
                <li>Not post fraudulent or misleading job listings</li>
                <li>Not harass other users or companies</li>
                <li>Not attempt to gain unauthorized access to our systems</li>
                <li>Comply with all applicable laws and regulations</li>
                <li>Respect intellectual property rights</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">Account Registration</h2>
              <p className="text-gray-600 mb-4">
                To access certain features, you may need to create an account. When you register:
              </p>
              <ul className="list-disc pl-6 text-gray-600 mb-4">
                <li>You must provide accurate and complete information</li>
                <li>You are responsible for maintaining the security of your account</li>
                <li>You must notify us immediately of any unauthorized use</li>
                <li>You are responsible for all activities under your account</li>
                <li>We may suspend or terminate accounts for violations</li>
              </ul>

              <h3 className="text-xl font-medium text-gray-900 mb-3 mt-6">Authentication Methods</h3>
              <p className="text-gray-600 mb-3">
                We offer two methods to create and access your account:
              </p>
              <ul className="list-disc pl-6 text-gray-600 mb-4">
                <li><strong>Email and Password</strong> - Traditional registration with email verification required</li>
                <li><strong>Google OAuth</strong> - Sign in using your existing Google account</li>
              </ul>

              <h3 className="text-xl font-medium text-gray-900 mb-3 mt-6">Email Verification Requirement</h3>
              <p className="text-gray-600 mb-3">
                For email/password registrations, email verification is mandatory:
              </p>
              <ul className="list-disc pl-6 text-gray-600 mb-4">
                <li>A verification email is sent upon registration</li>
                <li>You must click the verification link to activate your account</li>
                <li>Verification links expire after 24 hours</li>
                <li>You cannot sign in until your email is verified</li>
                <li>Google OAuth users are automatically verified</li>
              </ul>
              <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 mb-4">
                <p className="text-yellow-800">
                  <strong>Important:</strong> If you don't receive the verification email, check your spam folder or contact support for assistance.
                </p>
              </div>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">Job Listings</h2>
              <h3 className="text-xl font-medium text-gray-900 mb-3">For Job Seekers</h3>
              <ul className="list-disc pl-6 text-gray-600 mb-4">
                <li>Job listings are provided by third-party companies</li>
                <li>We do not verify the accuracy or legitimacy of all postings</li>
                <li>Applications are made directly to the hiring companies</li>
                <li>We are not responsible for the hiring process</li>
                <li>Research companies before applying</li>
              </ul>

              <h3 className="text-xl font-medium text-gray-900 mb-3">For Employers</h3>
              <ul className="list-disc pl-6 text-gray-600 mb-4">
                <li>Job postings must be accurate and not misleading</li>
                <li>You must have authority to post the positions listed</li>
                <li>We reserve the right to remove inappropriate postings</li>
                <li>Paid postings may be subject to additional terms</li>
                <li>You must comply with employment laws</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">External Links and Applications</h2>
              <p className="text-gray-600 mb-4">
                Our platform contains links to external websites, including:
              </p>
              <ul className="list-disc pl-6 text-gray-600 mb-4">
                <li>Company websites for job applications</li>
                <li>Third-party job posting platforms</li>
                <li>Social media profiles</li>
                <li>External resources and tools</li>
              </ul>
              <div className="bg-red-50 border-l-4 border-red-400 p-4 mb-4">
                <p className="text-red-800">
                  <strong>Disclaimer:</strong> We are not responsible for the content, privacy practices, or security 
                  of external websites. Apply at your own risk.
                </p>
              </div>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">Prohibited Activities</h2>
              <p className="text-gray-600 mb-4">You may not use our platform to:</p>
              <ul className="list-disc pl-6 text-gray-600 mb-4">
                <li>Post fraudulent or scam job listings</li>
                <li>Collect user information without consent</li>
                <li>Send unsolicited commercial messages</li>
                <li>Attempt to disrupt or damage our services</li>
                <li>Use automated tools to access our platform</li>
                <li>Violate any applicable laws or regulations</li>
                <li>Impersonate other users or companies</li>
                <li>Post discriminatory or offensive content</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">Intellectual Property</h2>
              <p className="text-gray-600 mb-4">
                All content on Green Jobs, including job listings, descriptions, and design elements, 
                is protected by intellectual property laws. You may not:
              </p>
              <ul className="list-disc pl-6 text-gray-600 mb-4">
                <li>Copy, reproduce, or distribute our content</li>
                <li>Use our content for commercial purposes</li>
                <li>Modify or create derivative works</li>
                <li>Infringe on our trademarks or copyrights</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">Privacy and Data Protection</h2>
              <p className="text-gray-600 mb-4">
                Your privacy is important to us. Our collection and use of personal information is governed 
                by our Privacy Policy, which forms part of these Terms.
              </p>
              <ul className="list-disc pl-6 text-gray-600 mb-4">
                <li>We collect minimal personal information (email, name, password)</li>
                <li>We do not collect CVs or resumes</li>
                <li>We use Google OAuth for authentication (collects email, name, profile picture)</li>
                <li>We use Resend for email verification emails</li>
                <li>We do not sell your data to third parties</li>
                <li>You can access, update, or delete your information</li>
              </ul>
              <p className="text-gray-600 mb-4">
                Please review our Privacy Policy for detailed information about data collection, including specifics on Google OAuth and email verification.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">Limitation of Liability</h2>
              <p className="text-gray-600 mb-4">
                To the fullest extent permitted by law:
              </p>
              <ul className="list-disc pl-6 text-gray-600 mb-4">
                <li>We are not liable for job listing accuracy</li>
                <li>We are not responsible for hiring decisions</li>
                <li>We are not liable for external website content</li>
                <li>We are not responsible for user interactions</li>
                <li>Our liability is limited to the fees paid (if any)</li>
              </ul>
              <div className="bg-blue-50 border-l-4 border-blue-400 p-4 mb-4">
                <p className="text-blue-800">
                  <strong>Important:</strong> We are a job board aggregator, not a recruitment service. 
                  All hiring decisions are made by the posting companies.
                </p>
              </div>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">Service Availability</h2>
              <p className="text-gray-600 mb-4">
                While we strive to maintain high service availability:
              </p>
              <ul className="list-disc pl-6 text-gray-600 mb-4">
                <li>We do not guarantee uninterrupted service</li>
                <li>We may perform maintenance or updates</li>
                <li>Service may be temporarily unavailable</li>
                <li>We are not liable for service disruptions</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">Termination</h2>
              <p className="text-gray-600 mb-4">
                We may terminate or suspend your access to Green Jobs:
              </p>
              <ul className="list-disc pl-6 text-gray-600 mb-4">
                <li>For violation of these terms</li>
                <li>For fraudulent or illegal activities</li>
                <li>At our discretion with reasonable notice</li>
                <li>You may terminate your account at any time</li>
              </ul>
              <p className="text-gray-600 mb-4">
                Upon termination, your right to use the platform ceases immediately.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">Dispute Resolution</h2>
              <p className="text-gray-600 mb-4">
                Any disputes arising from these terms shall be resolved through:
              </p>
              <ol className="list-decimal pl-6 text-gray-600 mb-4">
                <li>Good faith negotiation between parties</li>
                <li>Mediation if direct negotiation fails</li>
                <li>Legal proceedings in appropriate jurisdiction</li>
              </ol>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">Changes to Terms</h2>
              <p className="text-gray-600 mb-4">
                We may update these Terms of Service periodically. Changes will be effective immediately 
                upon posting. We will notify users of significant changes through:
              </p>
              <ul className="list-disc pl-6 text-gray-600 mb-4">
                <li>Email notifications</li>
                <li>Platform announcements</li>
                <li>Website banners or notices</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">Contact Information</h2>
              <p className="text-gray-600 mb-4">
                If you have questions about these Terms of Service, please contact us:
              </p>
              <div className="bg-gray-50 p-4 rounded-lg">
                <p className="text-gray-600">
                  <strong>Email:</strong> legal@green-jobs.co.za<br />
                  <strong>Platform:</strong> <a href="https://green-jobs-a75e.onrender.com" className="text-green-600 hover:text-green-700">green-jobs-a75e.onrender.com</a>
                </p>
              </div>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">Governing Law</h2>
              <p className="text-gray-600 mb-4">
                These Terms of Service are governed by and construed in accordance with the laws 
                of South Africa, without regard to conflict of law principles.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">Platform Disclaimer</h2>
              <div className="bg-blue-50 border-l-4 border-blue-400 p-4">
                <p className="text-blue-800 mb-2">
                  <strong>Green Jobs is a job board aggregator, not a recruitment agency.</strong>
                </p>
                <p className="text-blue-800">
                  We do not collect CVs, conduct interviews, or participate in hiring decisions. 
                  We simply provide a platform for companies to post job listings and for job seekers to discover opportunities. 
                  All applications are processed directly by the hiring companies, and we are not responsible for the hiring process.
                </p>
              </div>
            </section>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
