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

export default function Issues() {
  const [issues, setIssues] = useState<Issue[]>([])

  useEffect(() => {
    fetch('/api/issues').then(res => res.json()).then(setIssues)
  }, [])

  return (
    <div className="max-w-4xl mx-auto mt-10">
      <h1 className="text-2xl font-bold mb-4">Reported Issues</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {issues.map(issue => (
          <div key={issue._id} className="bg-white p-4 rounded shadow">
            <h2 className="font-bold">{issue.title}</h2>
            <p>{issue.description}</p>
            <p>Location: {issue.location}</p>
            <p>Status: {issue.status}</p>
            {issue.photo && <img src={issue.photo} alt="Issue" className="w-full mt-2" />}
          </div>
        ))}
      </div>
    </div>
  )
}