'use client'

import { useEffect, useState } from 'react'

interface Issue {
  _id: string
  title: string
  description: string
  location: string
  status: string
  photo?: string
}

export default function Admin() {
  const [issues, setIssues] = useState<Issue[]>([])

  useEffect(() => {
    fetch('/api/issues').then(res => res.json()).then(setIssues)
  }, [])

  const updateStatus = async (id: string, status: string) => {
    await fetch(`/api/issues/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status })
    })
    setIssues(issues.map(issue => issue._id === id ? { ...issue, status } : issue))
  }

  return (
    <div className="max-w-4xl mx-auto mt-10">
      <h1 className="text-2xl font-bold mb-4">Admin Panel</h1>
      <div className="space-y-4">
        {issues.map(issue => (
          <div key={issue._id} className="bg-white p-4 rounded shadow">
            <h2 className="font-bold">{issue.title}</h2>
            <p>{issue.description}</p>
            <p>Location: {issue.location}</p>
            <p>Status: {issue.status}</p>
            {issue.photo && <img src={issue.photo} alt="Issue" className="w-full mt-2" />}
            <div className="mt-2 space-x-2">
              <button onClick={() => updateStatus(issue._id, 'In Progress')} className="bg-yellow-500 text-white px-2 py-1 rounded">In Progress</button>
              <button onClick={() => updateStatus(issue._id, 'Resolved')} className="bg-green-500 text-white px-2 py-1 rounded">Resolved</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}