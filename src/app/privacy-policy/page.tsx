import { Metadata } from 'next'
import Header from '@/components/Header'
import Footer from '@/components/Footer'

export const metadata: Metadata = {
  title: 'Privacy Policy - Green Jobs',
  description: 'Privacy policy for Green Jobs job board platform',
}

export default function PrivacyPolicy() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="bg-white rounded-lg shadow-sm p-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-8">Privacy Policy</h1>
          
          <div className="prose prose-lg max-w-none">
            <p className="text-gray-600 mb-6">
              <strong>Last updated:</strong> {new Date().toLocaleDateString()}
            </p>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">Introduction</h2>
              <p className="text-gray-600 mb-4">
                Green Jobs is a job board platform that aggregates and displays job listings from external companies and sources. 
                We are not a recruitment agency, employer, or job placement service. This Privacy Policy explains how we collect, 
                use, and protect information when you use our platform.
              </p>
              <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 mb-4">
                <p className="text-yellow-800">
                  <strong>Important:</strong> Green Jobs does not collect CVs, resumes, or personal employment information. 
                  All job applications are processed directly on the original company's website.
                </p>
              </div>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">Information We Collect</h2>
              
              <h3 className="text-xl font-medium text-gray-900 mb-3">Account Information</h3>
              <ul className="list-disc pl-6 text-gray-600 mb-4">
                <li><strong>Email address</strong> - Required for account creation and authentication</li>
                <li><strong>Name</strong> - Optional, collected during registration or from Google OAuth</li>
                <li><strong>Password</strong> - Encrypted and securely stored for email/password authentication</li>
                <li><strong>User role</strong> - Either USER or ADMIN, determines access permissions</li>
                <li><strong>Email verification status</strong> - Tracks whether your email has been verified</li>
              </ul>

              <h3 className="text-xl font-medium text-gray-900 mb-3">Google OAuth Information</h3>
              <p className="text-gray-600 mb-3">
                When you sign up or sign in using Google, we collect the following information from your Google account:
              </p>
              <ul className="list-disc pl-6 text-gray-600 mb-4">
                <li><strong>Email address</strong> - Used for account identification and verification</li>
                <li><strong>Name</strong> - Your display name from your Google profile</li>
                <li><strong>Profile picture</strong> - Your Google profile image (optional)</li>
              </ul>
              <div className="bg-green-50 border-l-4 border-green-400 p-4 mb-4">
                <p className="text-green-800">
                  <strong>Note:</strong> Google OAuth users are automatically considered verified since Google handles email verification on their end.
                </p>
              </div>

              <h3 className="text-xl font-medium text-gray-900 mb-3">Email Verification Process</h3>
              <p className="text-gray-600 mb-3">
                For email/password registrations, we implement an email verification process:
              </p>
              <ul className="list-disc pl-6 text-gray-600 mb-4">
                <li>A verification email is sent to your registered email address upon registration</li>
                <li>The email contains a unique verification link valid for 24 hours</li>
                <li>Clicking the link verifies your email and activates your account</li>
                <li>Until verified, you cannot sign in to your account</li>
                <li>We use <strong>Resend</strong> as our email service provider to send verification emails</li>
              </ul>
              <div className="bg-blue-50 border-l-4 border-blue-400 p-4 mb-4">
                <p className="text-blue-800">
                  <strong>Why we verify:</strong> Email verification helps prevent spam accounts, ensures account security, and confirms you have access to the email address provided.
                </p>
              </div>

              <h3 className="text-xl font-medium text-gray-900 mb-3">Usage Data</h3>
              <ul className="list-disc pl-6 text-gray-600 mb-4">
                <li>Pages visited and time spent on our platform</li>
                <li>Job searches and filters used</li>
                <li>IP address and browser information</li>
                <li>Device information and general location</li>
              </ul>

              <h3 className="text-xl font-medium text-gray-900 mb-3">What We Don't Collect</h3>
              <ul className="list-disc pl-6 text-gray-600 mb-4">
                <li>CVs, resumes, or employment history</li>
                <li>Job applications or application status</li>
                <li>Sensitive personal information</li>
                <li>Financial information</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">How We Use Your Information</h2>
              <ul className="list-disc pl-6 text-gray-600 mb-4">
                <li>To provide and maintain our job board service</li>
                <li>To authenticate users and manage accounts</li>
                <li>To improve our platform and user experience</li>
                <li>To analyze usage patterns and platform performance</li>
                <li>To ensure security and prevent fraudulent activities</li>
                <li>To communicate important service updates</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">Data Sharing and Third Parties</h2>
              <p className="text-gray-600 mb-4">
                We do not sell, rent, or share your personal information with third parties for marketing purposes. 
                We may share information only in the following circumstances:
              </p>
              <ul className="list-disc pl-6 text-gray-600 mb-4">
                <li><strong>Google OAuth</strong> - When you use Google sign-in, Google shares your email, name, and profile picture with us based on your OAuth permissions</li>
                <li><strong>Resend Email Service</strong> - Your email address is shared with Resend solely for the purpose of sending verification emails. Resend does not use your data for other purposes.</li>
                <li><strong>Service providers</strong> - With service providers who help us operate our platform (e.g., hosting, database providers like Prisma)</li>
                <li><strong>Legal requirements</strong> - When required by law or to protect our rights and safety</li>
                <li><strong>With your consent</strong> - With your explicit consent for specific purposes</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">External Job Applications</h2>
              <p className="text-gray-600 mb-4">
                When you click "Apply" on any job listing, you will be redirected to the original company's website. 
                Green Jobs has no control over the privacy practices of these external sites and is not responsible 
                for the information you provide to them.
              </p>
              <div className="bg-red-50 border-l-4 border-red-400 p-4 mb-4">
                <p className="text-red-800">
                  <strong>Warning:</strong> Always review the privacy policy of the company where you're applying, 
                  as they will handle your application data directly.
                </p>
              </div>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">Data Security</h2>
              <p className="text-gray-600 mb-4">
                We implement appropriate technical and organizational measures to protect your personal information, 
                including:
              </p>
              <ul className="list-disc pl-6 text-gray-600 mb-4">
                <li>Secure authentication and session management</li>
                <li>Encrypted data transmission (HTTPS)</li>
                <li>Regular security monitoring and updates</li>
                <li>Access controls and employee training</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">Your Rights</h2>
              <p className="text-gray-600 mb-4">
                You have the right to:
              </p>
              <ul className="list-disc pl-6 text-gray-600 mb-4">
                <li>Access your personal information</li>
                <li>Correct inaccurate information</li>
                <li>Delete your account and associated data</li>
                <li>Opt out of non-essential data processing</li>
                <li>Request a copy of your data</li>
              </ul>
              <p className="text-gray-600 mb-4">
                To exercise these rights, please contact us using the information below.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">Cookies and Tracking</h2>
              <p className="text-gray-600 mb-4">
                We use cookies and similar technologies to:
              </p>
              <ul className="list-disc pl-6 text-gray-600 mb-4">
                <li>Maintain your login session</li>
                <li>Remember your preferences</li>
                <li>Analyze platform usage</li>
                <li>Improve user experience</li>
              </ul>
              <p className="text-gray-600 mb-4">
                You can control cookies through your browser settings, but this may affect some features of our platform.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">Children's Privacy</h2>
              <p className="text-gray-600 mb-4">
                Our platform is not intended for individuals under 18 years of age. We do not knowingly collect 
                personal information from children. If we become aware that we have collected information from a child, 
                we will take steps to delete it promptly.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">International Data Transfers</h2>
              <p className="text-gray-600 mb-4">
                Your information may be transferred to and processed in countries other than your own. We ensure 
                appropriate safeguards are in place to protect your data in accordance with applicable data 
                protection laws.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">Changes to This Policy</h2>
              <p className="text-gray-600 mb-4">
                We may update this Privacy Policy from time to time. We will notify you of any changes by:
              </p>
              <ul className="list-disc pl-6 text-gray-600 mb-4">
                <li>Posting the updated policy on our platform</li>
                <li>Sending email notifications for significant changes</li>
                <li>Displaying prominent notices on our platform</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">Contact Information</h2>
              <p className="text-gray-600 mb-4">
                If you have questions about this Privacy Policy or want to exercise your rights, please contact us:
              </p>
              <div className="bg-gray-50 p-4 rounded-lg">
                <p className="text-gray-600">
                  <strong>Email:</strong> privacy@green-jobs.co.za<br />
                  <strong>Platform:</strong> <a href="https://green-jobs-a75e.onrender.com" className="text-green-600 hover:text-green-700">green-jobs-a75e.onrender.com</a>
                </p>
              </div>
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
                  All applications are processed directly by the hiring companies.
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
