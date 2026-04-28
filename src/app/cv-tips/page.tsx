import Header from '@/components/Header'

export default function CVTips() {
  const sections = [
    {
      title: "CV Structure and Format",
      tips: [
        "Keep your CV to 1-2 pages maximum for most positions",
        "Use a clean, professional font like Arial, Calibri, or Times New Roman",
        "Set font size between 10-12pt for body text, 14-16pt for headings",
        "Use consistent formatting and spacing throughout",
        "Save as PDF to preserve formatting across devices",
        "Include your name and contact information in the header"
      ]
    },
    {
      title: "Contact Information",
      tips: [
        "Include your full name, phone number, and professional email address",
        "Add your LinkedIn profile URL (make sure it's updated)",
        "Include your location (city, country is sufficient)",
        "Avoid including personal details like age, marital status, or religion",
        "Ensure your email address sounds professional (avoid nicknames)"
      ]
    },
    {
      title: "Professional Summary",
      tips: [
        "Write a compelling 3-4 line summary at the top of your CV",
        "Highlight your key skills, experience, and career goals",
        "Tailor this section to each job application",
        "Use action verbs and quantify achievements when possible",
        "Focus on what makes you unique and valuable to employers"
      ]
    },
    {
      title: "Work Experience",
      tips: [
        "List work experience in reverse chronological order",
        "Include company name, your position, and dates of employment",
        "Use bullet points to describe your responsibilities and achievements",
        "Start each bullet point with an action verb (Managed, Developed, Created, etc.)",
        "Quantify your achievements with numbers and percentages",
        "Focus on results and impact rather than just duties"
      ]
    },
    {
      title: "Education",
      tips: [
        "List your highest qualification first",
        "Include institution name, degree, and graduation date",
        "Add relevant coursework if you're a recent graduate",
        "Include academic achievements if they're impressive",
        "Mention relevant certifications and professional development"
      ]
    },
    {
      title: "Skills Section",
      tips: [
        "Create a dedicated skills section highlighting your strengths",
        "Group skills by categories (Technical, Soft Skills, Languages)",
        "Include proficiency levels (Beginner, Intermediate, Advanced, Expert)",
        "Focus on skills relevant to the job you're applying for",
        "Include both hard skills (software, tools) and soft skills (communication, leadership)"
      ]
    },
    {
      title: "Common CV Mistakes to Avoid",
      tips: [
        "Typos and grammatical errors - always proofread multiple times",
        "Using generic CVs for all applications",
        "Including outdated or irrelevant work experience",
        "Using clichés like 'hard worker' or 'team player' without examples",
        "Including photos unless specifically requested",
        "Using fancy graphics or colors that distract from content"
      ]
    },
    {
      title: "Tailoring Your CV",
      tips: [
        "Read job descriptions carefully and identify key requirements",
        "Mirror the language and keywords used in job postings",
        "Highlight relevant experience that matches the role",
        "Remove irrelevant information to keep your CV focused",
        "Research the company and align your CV with their values",
        "Consider the industry norms for CV formatting"
      ]
    }
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            CV Writing Tips
          </h1>
          <p className="text-lg text-gray-600">
            Professional advice to help you create a standout CV that gets you hired
          </p>
        </div>

        <div className="bg-blue-50 border-l-4 border-blue-400 p-6 mb-8">
          <div className="flex">
            <div className="flex-shrink-0">
              <svg className="h-5 w-5 text-blue-400" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
              </svg>
            </div>
            <div className="ml-3">
              <p className="text-sm text-blue-700">
                <strong>Pro Tip:</strong> Your CV is often the first impression employers have of you. Make it count by presenting your skills and experience in the best possible way.
              </p>
            </div>
          </div>
        </div>

        <div className="space-y-8">
          {sections.map((section, index) => (
            <div key={index} className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                {section.title}
              </h2>
              <ul className="space-y-3">
                {section.tips.map((tip, tipIndex) => (
                  <li key={tipIndex} className="flex items-start">
                    <span className="flex-shrink-0 h-6 w-6 rounded-full bg-green-100 flex items-center justify-center mt-0.5 mr-3">
                      <svg className="h-4 w-4 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                    </span>
                    <span className="text-gray-600 leading-relaxed">{tip}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 bg-green-50 rounded-lg p-8 text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            Ready to Apply These Tips?
          </h2>
          <p className="text-gray-600 mb-6">
            Now that you have the tools to create an impressive CV, start browsing for your dream job!
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/jobs"
              className="inline-flex items-center justify-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-white bg-green-600 hover:bg-green-700 transition-colors"
            >
              Browse Jobs
            </a>
            <a
              href="/faqs"
              className="inline-flex items-center justify-center px-6 py-3 border border-gray-300 text-base font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 transition-colors"
            >
              More FAQs
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}
