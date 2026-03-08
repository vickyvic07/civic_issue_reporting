import { NextRequest, NextResponse } from 'next/server'
import dbConnect from '../../../lib/mongodb'
import Issue from '../../../models/Issue'
import path from 'path'
import fs from 'fs'

export async function GET() {
  await dbConnect()
  const issues = await Issue.find({})
  return NextResponse.json(issues)
}

export async function POST(request: NextRequest) {
  await dbConnect()
  const formData = await request.formData()
  const title = formData.get('title') as string
  const description = formData.get('description') as string
  const location = formData.get('location') as string
  const photo = formData.get('photo') as File

  let photoPath = ''
  if (photo) {
    const buffer = Buffer.from(await photo.arrayBuffer())
    const filename = Date.now() + path.extname(photo.name)
    fs.writeFileSync(path.join('./public/uploads', filename), buffer)
    photoPath = `/uploads/${filename}`
  }

  const issue = new Issue({ title, description, location, photo: photoPath })
  await issue.save()

  return NextResponse.json({ message: 'Issue created' }, { status: 201 })
}