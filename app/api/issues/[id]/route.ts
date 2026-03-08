import { NextRequest, NextResponse } from 'next/server'
import dbConnect from '../../../../lib/mongodb'
import Issue from '../../../../models/Issue'

export async function PATCH(request: NextRequest, { params }: { params: { id: string } }) {
  await dbConnect()
  const { status } = await request.json()
  await Issue.findByIdAndUpdate(params.id, { status })
  return NextResponse.json({ message: 'Status updated' })
}