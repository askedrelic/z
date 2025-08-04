import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'

export async function GET() {
  try {
    const parks = await db.park.findMany({
      orderBy: {
        createdAt: 'desc'
      }
    })

    return NextResponse.json(parks)
  } catch (error) {
    console.error('Error fetching parks:', error)
    return NextResponse.json(
      { error: 'Failed to fetch parks' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { name, description, imageUrl } = body

    if (!name || !name.trim()) {
      return NextResponse.json(
        { error: 'Park name is required' },
        { status: 400 }
      )
    }

    const park = await db.park.create({
      data: {
        name: name.trim(),
        description: description?.trim() || null,
        imageUrl: imageUrl?.trim() || null
      }
    })

    return NextResponse.json(park, { status: 201 })
  } catch (error) {
    console.error('Error creating park:', error)
    
    // Handle unique constraint violation
    if (error instanceof Error && error.message.includes('UNIQUE constraint failed')) {
      return NextResponse.json(
        { error: 'A park with this name already exists' },
        { status: 409 }
      )
    }

    return NextResponse.json(
      { error: 'Failed to create park' },
      { status: 500 }
    )
  }
}