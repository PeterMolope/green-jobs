'use client'

import { useState, useEffect } from 'react'
import { useSession } from 'next-auth/react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import Header from '@/components/Header'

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
  createdAt: string
}

interface SavedJob {
  id: string
  jobId: string
  createdAt: string
  job: Job
}

export default function SavedJobsPage() {
  const [savedJobs, setSavedJobs] = useState<SavedJob[]>([])
  const [loading, setLoading] = useState(true)
  const { data: session, status } = useSession()
  const router = useRouter()

  useEffect(() => {
    if (status === 'unauthenticated') {
      router.push('/login')
      return
    }

    if (status === 'authenticated') {
      fetchSavedJobs()
    }
  }, [status, router])

  const fetchSavedJobs = async () => {
    try {
      const response = await fetch('/api/user/saved-jobs')
      if (response.ok) {
        const data = await response.json()
        setSavedJobs(data)
      }
    } catch (error) {
      console.error('Error fetching saved jobs:', error)
    } finally {
      setLoading(false)
    }
  }

  const unsaveJob = async (jobId: string) => {
    try {
      const response = await fetch(`/api/jobs/${jobId}/save`, {
        method: 'DELETE',
      })

      if (response.ok) {
        setSavedJobs(savedJobs.filter(sj => sj.jobId !== jobId))
      }
    } catch (error) {
      console.error('Error unsaving job:', error)
    }
  }

  if (status === 'loading' || loading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Header />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center">Loading...</div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white rounded-lg border border-gray-200 p-6 mb-6">
          <h1 className="text-2xl font-bold text-gray-900 mb-2">
            Saved Jobs
          </h1>
          <p className="text-gray-600">
            {savedJobs.length} {savedJobs.length === 1 ? 'job' : 'jobs'} saved
          </p>
        </div>

        {savedJobs.length > 0 ? (
          <div className="space-y-4">
            {savedJobs.map((savedJob) => (
              <Card key={savedJob.id} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="flex justify-between items-start">
                    <div>
                      <CardTitle className="text-xl mb-2">{savedJob.job.title}</CardTitle>
                      <p className="text-lg font-medium text-gray-700">{savedJob.job.company}</p>
                    </div>
                    <span className="bg-green-100 text-green-800 text-xs font-medium px-2.5 py-0.5 rounded">
                      {savedJob.job.category}
                    </span>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600 mb-4 line-clamp-2">
                    {savedJob.job.description}
                  </p>
                  
                  <div className="flex flex-wrap gap-4 text-sm text-gray-600 mb-4">
                    <div className="flex items-center">
                      <span className="mr-2">📍</span> {savedJob.job.location}
                    </div>
                    <div className="flex items-center">
                      <span className="mr-2">💼</span> {savedJob.job.type}
                    </div>
                    {savedJob.job.salary && (
                      <div className="flex items-center">
                        <span className="mr-2">💰</span> {savedJob.job.salary}
                      </div>
                    )}
                    <div className="flex items-center">
                      <span className="mr-2">📅</span> {new Date(savedJob.job.createdAt).toLocaleDateString()}
                    </div>
                    <div className="flex items-center">
                      <span className="mr-2">💾</span> Saved {new Date(savedJob.createdAt).toLocaleDateString()}
                    </div>
                  </div>
                  
                  <div className="flex gap-3">
                    <Link href={`/jobs/${savedJob.job.slug}`}>
                      <Button>View Details</Button>
                    </Link>
                    <Button 
                      variant="outline"
                      onClick={() => unsaveJob(savedJob.jobId)}
                    >
                      Remove
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
          <div className="text-center py-12 bg-white rounded-lg border border-gray-200">
            <div className="text-gray-400 mb-4">
              <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">💾</span>
              </div>
            </div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">No saved jobs yet</h3>
            <p className="text-gray-600 mb-4">
              Start saving jobs you're interested in by clicking the "Save Job" button on any job listing.
            </p>
            <Link href="/jobs">
              <Button>Browse Jobs</Button>
            </Link>
          </div>
        )}
      </div>
    </div>
  )
}
