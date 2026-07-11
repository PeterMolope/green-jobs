'use client'

import { useState, useEffect, Suspense } from 'react'
import { useSearchParams } from 'next/navigation'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { useSession } from 'next-auth/react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import Header from '@/components/Header'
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
  createdAt: string
}

function JobsContent() {
  const [jobs, setJobs] = useState<Job[]>([])
  const [savedJobs, setSavedJobs] = useState<Set<string>>(new Set())
  const [loading, setLoading] = useState(true)
  const searchParams = useSearchParams()
  const router = useRouter()
  const { data: session } = useSession()

  const categories = ['all', 'Technology', 'Finance', 'Healthcare', 'Education', 'Marketing', 'Sales', 'Engineering', 'Customer Service']
  const locations = ['all', 'johannesburg', 'cape town', 'durban', 'pretoria', 'port elizabeth', 'bloemfontein']
  const jobTypes = ['all', 'full-time', 'part-time', 'contract', 'remote', 'internship']

  const [filters, setFilters] = useState({
    search: searchParams.get('search') || '',
    category: searchParams.get('category') || 'all',
    location: searchParams.get('location') || 'all',
    type: searchParams.get('type') || 'all'
  })

  useEffect(() => {
    fetchJobs()
    if (session?.user) {
      fetchSavedJobs()
    }
  }, [filters, session])

  const fetchSavedJobs = async () => {
    if (!session?.user) return
    try {
      const response = await fetch('/api/user/saved-jobs')
      if (response.ok) {
        const data = await response.json()
        const savedJobIds = new Set(data.map((sj: any) => sj.jobId) as string[])
        setSavedJobs(savedJobIds)
      }
    } catch (error) {
      console.error('Error fetching saved jobs:', error)
    }
  }

  const toggleSaveJob = async (jobId: string) => {
    if (!session?.user) {
      alert('Please sign in to save jobs')
      return
    }

    try {
      const isSaved = savedJobs.has(jobId)
      const response = await fetch(`/api/jobs/${jobId}/save`, {
        method: isSaved ? 'DELETE' : 'POST',
        credentials: 'include',
      })

      if (response.ok) {
        const newSavedJobs = new Set(savedJobs)
        if (isSaved) {
          newSavedJobs.delete(jobId)
        } else {
          newSavedJobs.add(jobId)
        }
        setSavedJobs(newSavedJobs)
      } else {
        const errorData = await response.json()
        console.error('Save job error:', errorData)
      }
    } catch (error) {
      console.error('Error toggling save job:', error)
    }
  }

  const fetchJobs = async () => {
    setLoading(true)
    try {
      const params = new URLSearchParams()
      if (filters.search) params.append('search', filters.search)
      if (filters.category !== 'all') params.append('category', filters.category)
      if (filters.location !== 'all') params.append('location', filters.location)
      if (filters.type !== 'all') params.append('type', filters.type)

      const data = await api.get(`/api/jobs?${params.toString()}`)
      setJobs(data)
    } catch (error) {
      console.error('Error fetching jobs:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleFilterChange = (key: string, value: string) => {
    const newFilters = { ...filters, [key]: value }
    setFilters(newFilters)
    
    const params = new URLSearchParams()
    Object.entries(newFilters).forEach(([k, v]) => {
      if (v && v !== 'all') params.append(k, v)
    })
    
    router.push(`/jobs?${params.toString()}`, { scroll: false })
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          <div className="lg:w-1/4">
            <div className="bg-white rounded-lg border border-gray-200 p-6 sticky top-24">
              <h2 className="text-lg font-semibold mb-6">Filters</h2>
              
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Search
                  </label>
                  <Input
                    type="text"
                    placeholder="Search jobs..."
                    value={filters.search}
                    onChange={(e) => handleFilterChange('search', e.target.value)}
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Category
                  </label>
                  <select
                    value={filters.category}
                    onChange={(e) => handleFilterChange('category', e.target.value)}
                    className="w-full border border-gray-300 rounded-md px-3 py-2"
                  >
                    {categories.map(cat => (
                      <option key={cat} value={cat}>
                        {cat.charAt(0).toUpperCase() + cat.slice(1)}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Location
                  </label>
                  <select
                    value={filters.location}
                    onChange={(e) => handleFilterChange('location', e.target.value)}
                    className="w-full border border-gray-300 rounded-md px-3 py-2"
                  >
                    {locations.map(loc => (
                      <option key={loc} value={loc}>
                        {loc.charAt(0).toUpperCase() + loc.slice(1)}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Job Type
                  </label>
                  <select
                    value={filters.type}
                    onChange={(e) => handleFilterChange('type', e.target.value)}
                    className="w-full border border-gray-300 rounded-md px-3 py-2"
                  >
                    {jobTypes.map(type => (
                      <option key={type} value={type}>
                        {type.charAt(0).toUpperCase() + type.slice(1)}
                      </option>
                    ))}
                  </select>
                </div>

                <Button
                  onClick={() => {
                    setFilters({ search: '', category: 'all', location: 'all', type: 'all' })
                    router.push('/jobs')
                  }}
                  variant="outline"
                  className="w-full"
                >
                  Clear Filters
                </Button>
              </div>
            </div>

          </div>

          <div className="lg:w-3/4">
            <div className="bg-white rounded-lg border border-gray-200 p-6 mb-6">
              <h1 className="text-2xl font-bold text-gray-900 mb-2">
                Job Listings
              </h1>
              <p className="text-gray-600">
                {jobs.length} {jobs.length === 1 ? 'job' : 'jobs'} found
              </p>
            </div>

            {loading ? (
              <div className="space-y-4">
                {[...Array(5)].map((_, i) => (
                  <Card key={i} className="animate-pulse">
                    <CardHeader>
                      <div className="h-4 bg-gray-200 rounded w-3/4"></div>
                      <div className="h-3 bg-gray-200 rounded w-1/2"></div>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-2">
                        <div className="h-3 bg-gray-200 rounded"></div>
                        <div className="h-3 bg-gray-200 rounded w-5/6"></div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            ) : jobs.length > 0 ? (
              <div className="space-y-4">
                {jobs.map((job) => (
                  <Card key={job.id} className="hover:shadow-lg transition-shadow">
                    <CardHeader>
                      <div className="flex justify-between items-start">
                        <div>
                          <CardTitle className="text-xl mb-2">{job.title}</CardTitle>
                          <p className="text-lg font-medium text-gray-700">{job.company}</p>
                        </div>
                        <span className="bg-green-100 text-green-800 text-xs font-medium px-2.5 py-0.5 rounded">
                          {job.category}
                        </span>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <p className="text-gray-600 mb-4 line-clamp-2">
                        {job.description}
                      </p>
                      
                      <div className="flex flex-wrap gap-4 text-sm text-gray-600 mb-4">
                        <div className="flex items-center">
                          <span className="mr-2">📍</span> {job.location}
                        </div>
                        <div className="flex items-center">
                          <span className="mr-2">💼</span> {job.type}
                        </div>
                        {job.salary && (
                          <div className="flex items-center">
                            <span className="mr-2">💰</span> {job.salary}
                          </div>
                        )}
                        <div className="flex items-center">
                          <span className="mr-2">📅</span> {new Date(job.createdAt).toLocaleDateString()}
                        </div>
                      </div>
                      
                      <div className="flex gap-3">
                        <Link href={`/jobs/${job.slug}`}>
                          <Button>View Details</Button>
                        </Link>
                        <Button 
                          variant={savedJobs.has(job.id) ? "default" : "outline"}
                          onClick={() => toggleSaveJob(job.id)}
                        >
                          {savedJobs.has(job.id) ? '✓ Saved' : 'Save Job'}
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
                    <span className="text-2xl">🔍</span>
                  </div>
                </div>
                <h3 className="text-lg font-medium text-gray-900 mb-2">No jobs found</h3>
                <p className="text-gray-600 mb-4">
                  Try adjusting your search criteria or browse all available positions.
                </p>
                <Button onClick={() => {
                  setFilters({ search: '', category: 'all', location: 'all', type: 'all' })
                  router.push('/jobs')
                }}>
                  Clear Filters
                </Button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default function JobsPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-gray-50"><Header /><div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8"><div className="text-center">Loading...</div></div></div>}>
      <JobsContent />
    </Suspense>
  )
}
