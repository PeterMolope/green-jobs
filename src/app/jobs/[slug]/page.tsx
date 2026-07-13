'use client'

import { useState, useEffect } from 'react'
import { useParams, useRouter, useSearchParams } from 'next/navigation'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import Header from '@/components/Header'
import { useSession, signIn } from 'next-auth/react'
import { api } from '@/lib/api'

interface Job {
  id: string
  title: string
  company: string
  location: string
  category: string
  type: string
  salary?: string
  slug: string
  description: string
  applyLink: string
  createdAt: string
}

export default function JobDetailPage() {
  const params = useParams()
  const router = useRouter()
  const searchParams = useSearchParams()
  const { data: session, status } = useSession()
  const [job, setJob] = useState<Job | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [hasApplied, setHasApplied] = useState(false)
  const [applying, setApplying] = useState(false)
  const [hasSaved, setHasSaved] = useState(false)
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    if (params.slug) {
      fetchJob(params.slug as string)
    }
  }, [params.slug])

  useEffect(() => {
    if (job) {
      checkApplicationStatus()
      checkSavedStatus()
    }
  }, [job, session])

  const checkSavedStatus = async () => {
    if (!session?.user?.email) return
    try {
      const response = await fetch('/api/user/saved-jobs')
      if (response.ok) {
        const savedJobs = await response.json()
        const saved = savedJobs.some((sj: any) => sj.jobId === job?.id)
        setHasSaved(saved)
      }
    } catch (error) {
      console.error('Error checking saved status:', error)
    }
  }

  const fetchJob = async (slug: string) => {
    try {
      const data = await api.get(`/api/jobs/${slug}`)
      setJob(data)
    } catch (error) {
      console.error('Error fetching job:', error)
      setError('Job not found')
    } finally {
      setLoading(false)
    }
  }

  const checkApplicationStatus = async () => {
    try {
      const response = await fetch('/api/applications')
      if (response.ok) {
        const applications = await response.json()
        const applied = applications.some((app: any) => app.jobId === job?.id)
        setHasApplied(applied)
      }
    } catch (error) {
      console.error('Error checking application status:', error)
    }
  }

  const handleApply = async () => {
    if (hasApplied) {
      return
    }

    setApplying(true)

    try {
      const response = await fetch('/api/applications', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          jobId: job?.id,
          coverLetter: null
        })
      })

      if (response.ok) {
        setHasApplied(true)
        // Also open the external apply link if available
        if (job?.applyLink) {
          window.open(job.applyLink, '_blank')
        }
      } else {
        const error = await response.json()
        alert(error.error || 'Failed to submit application')
      }
    } catch (error) {
      console.error('Error applying:', error)
      alert('Failed to submit application')
    } finally {
      setApplying(false)
    }
  }

  const handleSave = async () => {
    if (!session) {
      const currentUrl = window.location.pathname
      signIn(undefined, { callbackUrl: currentUrl })
      return
    }

    if (hasSaved) {
      // Unsave the job
      setSaving(true)
      try {
        const response = await fetch(`/api/jobs/${job?.id}/save`, {
          method: 'DELETE'
        })
        if (response.ok) {
          setHasSaved(false)
        } else {
          const error = await response.json()
          alert(error.error || 'Failed to unsave job')
        }
      } catch (error) {
        console.error('Error unsaving job:', error)
        alert('Failed to unsave job')
      } finally {
        setSaving(false)
      }
    } else {
      // Save the job
      setSaving(true)
      try {
        const response = await fetch(`/api/jobs/${job?.id}/save`, {
          method: 'POST'
        })
        if (response.ok) {
          setHasSaved(true)
        } else {
          const error = await response.json()
          alert(error.error || 'Failed to save job')
        }
      } catch (error) {
        console.error('Error saving job:', error)
        alert('Failed to save job')
      } finally {
        setSaving(false)
      }
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Header />
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="animate-pulse">
            <div className="h-8 bg-gray-200 rounded w-3/4 mb-4"></div>
            <div className="h-4 bg-gray-200 rounded w-1/2 mb-8"></div>
            <div className="bg-white rounded-lg border border-gray-200 p-8">
              <div className="space-y-4">
                <div className="h-4 bg-gray-200 rounded"></div>
                <div className="h-4 bg-gray-200 rounded w-5/6"></div>
                <div className="h-4 bg-gray-200 rounded w-4/6"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    )
  }

  if (error || !job) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Header />
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center py-12">
            <h1 className="text-2xl font-bold text-gray-900 mb-4">Job Not Found</h1>
            <p className="text-gray-600 mb-8">The job you're looking for doesn't exist or has been removed.</p>
            <Link href="/jobs">
              <Button>Browse All Jobs</Button>
            </Link>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          <div className="lg:w-3/4">
            <div className="bg-white rounded-lg border border-gray-200 p-8">
              <div className="mb-6">
                <div className="flex items-center gap-2 text-sm text-gray-500 mb-4">
                  <Link href="/" className="hover:text-green-600">Home</Link>
                  <span>/</span>
                  <Link href="/jobs" className="hover:text-green-600">Jobs</Link>
                  <span>/</span>
                  <span className="text-gray-900">{job.title}</span>
                </div>
                
                <h1 className="text-3xl font-bold text-gray-900 mb-4">{job.title}</h1>
                
                <div className="flex flex-wrap items-center gap-4 text-gray-600 mb-6">
                  <div className="flex items-center">
                    <span className="mr-2">🏢</span>
                    <span className="font-medium">{job.company}</span>
                  </div>
                  <div className="flex items-center">
                    <span className="mr-2">📍</span>
                    {job.location}
                  </div>
                  <div className="flex items-center">
                    <span className="mr-2">💼</span>
                    {job.type}
                  </div>
                  {job.salary && (
                    <div className="flex items-center">
                      <span className="mr-2">💰</span>
                      {job.salary}
                    </div>
                  )}
                  <div className="flex items-center">
                    <span className="mr-2">📅</span>
                    {new Date(job.createdAt).toLocaleDateString()}
                  </div>
                </div>

                <div className="flex flex-wrap gap-2 mb-6">
                  <span className="bg-green-100 text-green-800 text-xs font-medium px-2.5 py-0.5 rounded">
                    {job.category}
                  </span>
                  <span className="bg-blue-100 text-blue-800 text-xs font-medium px-2.5 py-0.5 rounded">
                    {job.type}
                  </span>
                </div>
              </div>

              <div className="prose max-w-none">
                <h2 className="text-xl font-semibold text-gray-900 mb-4">Job Description</h2>
                <div 
                  className="text-gray-700 leading-relaxed whitespace-pre-wrap"
                  dangerouslySetInnerHTML={{ __html: job.description.replace(/\n/g, '<br />') }}
                />
              </div>

              <div className="mt-8 pt-8 border-t border-gray-200">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">How to Apply</h3>
                <p className="text-gray-600 mb-6">
                  Click the button below to apply for this position. You will be redirected to the company's application page.
                </p>

                <p className="text-xs text-gray-500 mb-6">
                  By clicking the link above or any third-party link within this posting, you are leaving this site and going to a third-party website where the third-party website's terms and privacy policy apply.
                </p>

                <div className="flex gap-4">
                  <Button
                    onClick={handleApply}
                    size="lg"
                    className="bg-green-600 hover:bg-green-700"
                    disabled={applying}
                  >
                    {applying ? 'Submitting...' : hasApplied ? 'Applied' : 'Apply Now'}
                  </Button>
                  <Button
                    variant="outline"
                    size="lg"
                    onClick={handleSave}
                    disabled={saving}
                  >
                    {saving ? 'Saving...' : hasSaved ? 'Saved' : 'Save Job'}
                  </Button>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:w-1/4">
            <div className="bg-white rounded-lg border border-gray-200 p-6 sticky top-24">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Job Summary</h3>
              
              <div className="space-y-3">
                <div>
                  <p className="text-sm text-gray-500">Company</p>
                  <p className="font-medium">{job.company}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Location</p>
                  <p className="font-medium">{job.location}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Job Type</p>
                  <p className="font-medium">{job.type}</p>
                </div>
                {job.salary && (
                  <div>
                    <p className="text-sm text-gray-500">Salary</p>
                    <p className="font-medium">{job.salary}</p>
                  </div>
                )}
                <div>
                  <p className="text-sm text-gray-500">Category</p>
                  <p className="font-medium">{job.category}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Posted</p>
                  <p className="font-medium">{new Date(job.createdAt).toLocaleDateString()}</p>
                </div>
              </div>

              <div className="mt-6">
                <Button 
                  onClick={handleApply}
                  className="w-full bg-green-600 hover:bg-green-700"
                  disabled={applying}
                >
                  {applying ? 'Submitting...' : hasApplied ? 'Applied' : 'Apply Now'}
                </Button>
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  )
}
