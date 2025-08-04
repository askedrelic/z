import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'

export async function PATCH(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const body = await request.json()
    const { visited, name, description, imageUrl } = body

    // Check if park exists
    const existingPark = await db.park.findUnique({
      where: { id: params.id }
    })

    if (!existingPark) {
      return NextResponse.json(
        { error: 'Park not found' },
        { status: 404 }
      )
    }

    // Update park
    const updatedPark = await db.park.update({
      where: { id: params.id },
      data: {
        ...(visited !== undefined && { visited }),
        ...(name !== undefined && { name: name.trim() }),
        ...(description !== undefined && { description: description?.trim() || null }),
        ...(imageUrl !== undefined && { imageUrl: imageUrl?.trim() || null })
      }
    })

    return NextResponse.json(updatedPark)
  } catch (error) {
    console.error('Error updating park:', error)
    
    // Handle unique constraint violation for name updates
    if (error instanceof Error && error.message.includes('UNIQUE constraint failed')) {
      return NextResponse.json(
        { error: 'A park with this name already exists' },
        { status: 409 }
      )
    }

    return NextResponse.json(
      { error: 'Failed to update park' },
      { status: 500 }
    )
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    // Check if park exists
    const existingPark = await db.park.findUnique({
      where: { id: params.id }
    })

    if (!existingPark) {
      return NextResponse.json(
        { error: 'Park not found' },
        { status: 404 }
      )
    }

    // Delete park
    await db.park.delete({
      where: { id: params.id }
    })

    return NextResponse.json({ message: 'Park deleted successfully' })
  } catch (error) {
    console.error('Error deleting park:', error)
    return NextResponse.json(
      { error: 'Failed to delete park' },
      { status: 500 }
    )
  }
}