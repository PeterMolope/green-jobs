import Header from '@/components/Header'

export default function FAQs() {
  const faqs = [
    {
      question: "How do I create an account on Green Jobs?",
      answer: "Creating an account is simple! Click on the 'Get Started' button in the header, then choose to sign up with your Google account or create a new account with your email. The whole process takes less than a minute."
    },
    {
      question: "Is Green Jobs free to use?",
      answer: "Yes! Green Jobs is completely free for job seekers. You can browse jobs, create a profile, and apply to positions without any charges. For employers, we offer affordable posting packages with different features."
    },
    {
      question: "How do I apply for a job?",
      answer: "Once you find a job you're interested in, click on the 'View Details' button to see the full job description. If you meet the requirements, click 'Apply Now' and follow the application instructions. Some employers may redirect you to their application portal."
    },
    {
      question: "Can I save jobs to apply later?",
      answer: "Yes! When you're logged in, you can save jobs by clicking the bookmark icon on any job listing. Your saved jobs will appear in your dashboard under 'Saved Jobs' for easy access."
    },
    {
      question: "How often are new jobs posted?",
      answer: "New jobs are posted daily by employers across South Africa. We recommend checking the platform regularly or setting up job alerts for your preferred categories and locations."
    },
    {
      question: "What types of jobs are available on Green Jobs?",
      answer: "We feature a wide range of job categories including Technology, Finance, Healthcare, Education, Marketing, Sales, Engineering, Customer Service, and more. Jobs are available from entry-level to senior positions."
    },
    {
      question: "How do I know if a job posting is legitimate?",
      answer: "All job postings on Green Jobs are verified by our team before being published. We also provide employer verification badges and user reviews to help you identify legitimate opportunities."
    },
    {
      question: "Can I edit my application after submitting?",
      answer: "This depends on the employer's application process. If you apply directly through our platform, you can update your profile information. For external application portals, you'll need to contact the employer directly."
    },
    {
      question: "How do I report a suspicious job posting?",
      answer: "If you encounter a suspicious job posting, please report it by clicking the 'Report' button on the job listing. Our team will investigate immediately and take appropriate action."
    },
    {
      question: "Do you offer career advice or resources?",
      answer: "Yes! Check out our CV Tips section for resume writing advice, and our blog features regular career advice articles. We also partner with career coaches who can provide personalized guidance."
    }
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Frequently Asked Questions
          </h1>
          <p className="text-lg text-gray-600">
            Find answers to common questions about using Green Jobs
          </p>
        </div>

        <div className="space-y-6">
          {faqs.map((faq, index) => (
            <div key={index} className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-3">
                {faq.question}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {faq.answer}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-12 bg-green-50 rounded-lg p-8 text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            Still have questions?
          </h2>
          <p className="text-gray-600 mb-6">
            Can't find what you're looking for? Our support team is here to help!
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/contact"
              className="inline-flex items-center justify-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-white bg-green-600 hover:bg-green-700 transition-colors"
            >
              Contact Support
            </a>
            <a
              href="/"
              className="inline-flex items-center justify-center px-6 py-3 border border-gray-300 text-base font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 transition-colors"
            >
              Browse Jobs
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}
