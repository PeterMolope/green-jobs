"use client";

import { useState, useEffect, useRef } from "react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import Header from "@/components/Header";
import { api } from "@/lib/api";

interface Job {
  id: string;
  title: string;
  company: string;
  location: string;
  category: string;
  type: string;
  salary?: string;
  slug: string;
  description: string;
  applyLink: string;
  isActive: boolean;
  createdAt: string;
}

interface ExtractedJobData {
  jobTitle?: string;
  company?: string;
  location?: string;
  category?: string;
  jobType?: string;
  salary?: string;
  jobDescription?: string;
  applicationLink?: string;
}

export default function AdminPage() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [jobs, setJobs] = useState<Job[]>([]);
  const [loading, setLoading] = useState(true);
  const [isExtracting, setIsExtracting] = useState(false);
  const [smartPaste, setSmartPaste] = useState("");
  const [smartPasteError, setSmartPasteError] = useState("");
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [editingJob, setEditingJob] = useState<Job | null>(null);
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    company: "",
    location: "",
    category: "",
    type: "",
    salary: "",
    applyLink: "",
  });
  const smartPasteTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const smartPasteAbortRef = useRef<AbortController | null>(null);

  useEffect(() => {
    if (status === "loading") return;
    if (!session) {
      router.push("/login?callbackUrl=/admin");
      return;
    }
    if (session?.user?.role !== "ADMIN") {
      router.push("/access-denied");
      return;
    }
    fetchJobs();
  }, [session, status, router]);

  useEffect(() => {
    return () => {
      if (smartPasteTimerRef.current) {
        clearTimeout(smartPasteTimerRef.current);
      }
      smartPasteAbortRef.current?.abort();
    };
  }, []);

  const fetchJobs = async () => {
    try {
      const data = await api.get("/api/jobs?limit=100");
      setJobs(data);
    } catch (error) {
      console.error("Error fetching jobs:", error);
    } finally {
      setLoading(false);
    }
  };

  const applyExtractedData = (data: ExtractedJobData) => {
    setFormData((prev) => ({
      ...prev,
      title: data.jobTitle || prev.title,
      company: data.company || prev.company,
      location: data.location || prev.location,
      category: data.category || prev.category,
      type: data.jobType || prev.type,
      salary: data.salary || prev.salary,
      description: data.jobDescription || prev.description,
      applyLink: data.applicationLink || prev.applyLink,
    }));
  };

  const extractJobData = async (rawText: string) => {
    if (!rawText.trim()) {
      setIsExtracting(false);
      return;
    }

    smartPasteAbortRef.current?.abort();
    const controller = new AbortController();
    smartPasteAbortRef.current = controller;

    setIsExtracting(true);
    setSmartPasteError("");

    try {
      const response = await fetch("/api/smart-paste", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ text: rawText }),
        signal: controller.signal,
      });

      const result = await response.json();

      if (!response.ok || !result?.success) {
        throw new Error(
          result?.error ||
            "Unable to extract job data from the pasted content.",
        );
      }

      applyExtractedData(result.data as ExtractedJobData);
    } catch (error) {
      if (error instanceof DOMException && error.name === "AbortError") {
        return;
      }

      console.error("Error extracting job data:", error);
      setSmartPasteError(
        error instanceof Error
          ? error.message
          : "Unable to extract job data from the pasted content.",
      );
    } finally {
      if (smartPasteAbortRef.current === controller) {
        smartPasteAbortRef.current = null;
      }
      setIsExtracting(false);
    }
  };

  const handleSmartPasteChange = (value: string) => {
    setSmartPaste(value);
    setSmartPasteError("");

    if (smartPasteTimerRef.current) {
      clearTimeout(smartPasteTimerRef.current);
    }

    if (!value.trim()) {
      smartPasteAbortRef.current?.abort();
      smartPasteAbortRef.current = null;
      setIsExtracting(false);
      return;
    }

    if (value.trim().length < 20) {
      return;
    }

    smartPasteTimerRef.current = setTimeout(() => {
      void extractJobData(value);
    }, 700);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      if (session?.user?.role !== "ADMIN") {
        alert("Access denied. Admin access required.");
        return;
      }

      if (editingJob) {
        await api.put(`/api/jobs/${editingJob.slug}`, formData);
      } else {
        await api.post("/api/jobs", formData);
      }

      setFormData({
        title: "",
        description: "",
        company: "",
        location: "",
        category: "",
        type: "",
        salary: "",
        applyLink: "",
      });
      setShowCreateForm(false);
      setEditingJob(null);
      fetchJobs();
    } catch (error) {
      console.error("Error saving job:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (job: Job) => {
    if (session?.user?.role !== "ADMIN") {
      alert("Access denied. Admin access required.");
      return;
    }

    setEditingJob(job);
    setFormData({
      title: job.title,
      description: job.description,
      company: job.company,
      location: job.location,
      category: job.category,
      type: job.type,
      salary: job.salary || "",
      applyLink: job.applyLink,
    });
    setShowCreateForm(true);
  };

  const handleDelete = async (slug: string) => {
    if (!confirm("Are you sure you want to delete this job?")) return;

    if (session?.user?.role !== "ADMIN") {
      alert("Access denied. Admin access required.");
      return;
    }

    try {
      await api.delete(`/api/jobs/${slug}`);
      fetchJobs();
    } catch (error) {
      console.error("Error deleting job:", error);
    }
  };

  const handleToggleActive = async (job: Job) => {
    if (session?.user?.role !== "ADMIN") {
      alert("Access denied. Admin access required.");
      return;
    }

    try {
      await api.put(`/api/jobs/${job.slug}`, { isActive: !job.isActive });
      fetchJobs();
    } catch (error) {
      console.error("Error toggling job status:", error);
    }
  };

  if (status === "loading") {
    return (
      <div className="min-h-screen bg-gray-50">
        <Header />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="animate-pulse">
            <div className="h-8 bg-gray-200 rounded w-1/4 mb-8"></div>
            <div className="space-y-4">
              {[...Array(5)].map((_, i) => (
                <div key={i} className="h-20 bg-gray-200 rounded"></div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!session) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-6 rounded-xl border border-green-200 bg-white p-4 shadow-sm">
          <Label
            htmlFor="smartPaste"
            className="mb-2 flex items-center gap-2 text-sm font-semibold text-gray-700"
          >
            {isExtracting ? "⚡ Extracting job data..." : "Smart Paste"}
          </Label>
          <textarea
            id="smartPaste"
            value={smartPaste}
            onChange={(e) => handleSmartPasteChange(e.target.value)}
            placeholder="Paste full raw job posting text here to auto-fill fields..."
            rows={5}
            className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm shadow-sm focus:border-green-500 focus:outline-none"
          />
          {smartPasteError && (
            <p className="mt-2 text-sm text-red-600">{smartPasteError}</p>
          )}
        </div>

        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Admin Dashboard</h1>
          {session?.user?.role === "ADMIN" && (
            <Button onClick={() => setShowCreateForm(true)}>
              Create New Job
            </Button>
          )}
        </div>

        {session?.user?.role === "ADMIN" && (showCreateForm || editingJob) && (
          <Card className="mb-8">
            <CardHeader>
              <CardTitle>
                {editingJob ? "Edit Job" : "Create New Job"}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <Label htmlFor="title">Job Title</Label>
                    <Input
                      id="title"
                      value={formData.title}
                      onChange={(e) =>
                        setFormData({ ...formData, title: e.target.value })
                      }
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="company">Company</Label>
                    <Input
                      id="company"
                      value={formData.company}
                      onChange={(e) =>
                        setFormData({ ...formData, company: e.target.value })
                      }
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="location">Location</Label>
                    <Input
                      id="location"
                      value={formData.location}
                      onChange={(e) =>
                        setFormData({ ...formData, location: e.target.value })
                      }
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="category">Category</Label>
                    <Input
                      id="category"
                      value={formData.category}
                      onChange={(e) =>
                        setFormData({ ...formData, category: e.target.value })
                      }
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="type">Job Type</Label>
                    <Input
                      id="type"
                      value={formData.type}
                      onChange={(e) =>
                        setFormData({ ...formData, type: e.target.value })
                      }
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="salary">Salary (Optional)</Label>
                    <Input
                      id="salary"
                      value={formData.salary}
                      onChange={(e) =>
                        setFormData({ ...formData, salary: e.target.value })
                      }
                    />
                  </div>
                </div>
                <div>
                  <Label htmlFor="description">Job Description</Label>
                  <textarea
                    id="description"
                    value={formData.description}
                    onChange={(e) =>
                      setFormData({ ...formData, description: e.target.value })
                    }
                    required
                    rows={6}
                    className="w-full border border-gray-300 rounded-md px-3 py-2"
                  />
                </div>
                <div>
                  <Label htmlFor="applyLink">Application Link</Label>
                  <Input
                    id="applyLink"
                    type="url"
                    value={formData.applyLink}
                    onChange={(e) =>
                      setFormData({ ...formData, applyLink: e.target.value })
                    }
                    required
                  />
                </div>
                <div className="flex gap-4">
                  <Button type="submit" disabled={loading}>
                    {loading
                      ? "Saving..."
                      : editingJob
                        ? "Update Job"
                        : "Create Job"}
                  </Button>
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => {
                      setShowCreateForm(false);
                      setEditingJob(null);
                      setFormData({
                        title: "",
                        description: "",
                        company: "",
                        location: "",
                        category: "",
                        type: "",
                        salary: "",
                        applyLink: "",
                      });
                    }}
                  >
                    Cancel
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        )}

        <Card>
          <CardHeader>
            <CardTitle>Job Listings ({jobs.length})</CardTitle>
          </CardHeader>
          <CardContent>
            {loading ? (
              <div className="space-y-4">
                {[...Array(5)].map((_, i) => (
                  <div key={i} className="animate-pulse">
                    <div className="h-20 bg-gray-200 rounded"></div>
                  </div>
                ))}
              </div>
            ) : jobs.length > 0 ? (
              <div className="space-y-4">
                {jobs.map((job) => (
                  <div
                    key={job.id}
                    className="border border-gray-200 rounded-lg p-4"
                  >
                    <div className="flex justify-between items-start">
                      <div className="flex-1">
                        <h3 className="text-lg font-semibold text-gray-900 mb-2">
                          {job.title}
                        </h3>
                        <p className="text-gray-600 mb-2">{job.company}</p>
                        <div className="flex flex-wrap gap-4 text-sm text-gray-500">
                          <span>📍 {job.location}</span>
                          <span>💼 {job.type}</span>
                          <span>📂 {job.category}</span>
                          {job.salary && <span>💰 {job.salary}</span>}
                          <span>
                            📅 {new Date(job.createdAt).toLocaleDateString()}
                          </span>
                        </div>
                        <div className="mt-2">
                          <span
                            className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                              job.isActive
                                ? "bg-green-100 text-green-800"
                                : "bg-red-100 text-red-800"
                            }`}
                          >
                            {job.isActive ? "Active" : "Inactive"}
                          </span>
                        </div>
                      </div>
                      <div className="flex gap-2 ml-4">
                        <Link href={`/jobs/${job.slug}`} target="_blank">
                          <Button variant="outline" size="sm">
                            View
                          </Button>
                        </Link>
                        {session?.user?.role === "ADMIN" && (
                          <>
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => handleEdit(job)}
                            >
                              Edit
                            </Button>
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => handleToggleActive(job)}
                            >
                              {job.isActive ? "Deactivate" : "Activate"}
                            </Button>
                            <Button
                              variant="destructive"
                              size="sm"
                              onClick={() => handleDelete(job.slug)}
                            >
                              Delete
                            </Button>
                          </>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <p className="text-gray-600">No jobs posted yet.</p>
                {session?.user?.role === "ADMIN" && (
                  <Button
                    onClick={() => setShowCreateForm(true)}
                    className="mt-4"
                  >
                    Create Your First Job
                  </Button>
                )}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
