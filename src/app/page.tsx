'use client'

import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Switch } from '@/components/ui/switch'
import { Plus, MapPin, CheckCircle, Circle, Upload, Image as ImageIcon } from 'lucide-react'
import { toast } from 'sonner'

interface Park {
  id: string
  name: string
  description?: string
  imageUrl?: string
  visited: boolean
  createdAt: string
  updatedAt: string
}

export default function Home() {
  const [parks, setParks] = useState<Park[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [newPark, setNewPark] = useState({
    name: '',
    description: '',
    imageUrl: ''
  })
  const [selectedFile, setSelectedFile] = useState<File | null>(null)
  const [isUploading, setIsUploading] = useState(false)

  useEffect(() => {
    fetchParks()
  }, [])

  const fetchParks = async () => {
    try {
      const response = await fetch('/api/parks')
      if (response.ok) {
        const data = await response.json()
        setParks(data)
      } else {
        toast.error('Failed to fetch parks')
      }
    } catch (error) {
      toast.error('Error fetching parks')
    } finally {
      setIsLoading(false)
    }
  }

  const handleFileUpload = async (file: File): Promise<string> => {
    const formData = new FormData()
    formData.append('file', file)

    try {
      const response = await fetch('/api/upload', {
        method: 'POST',
        body: formData,
      })

      if (response.ok) {
        const data = await response.json()
        return data.imageUrl
      } else {
        const errorData = await response.json()
        throw new Error(errorData.error || 'Failed to upload image')
      }
    } catch (error) {
      throw new Error(error instanceof Error ? error.message : 'Failed to upload image')
    }
  }

  const handleCreatePark = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!newPark.name.trim()) {
      toast.error('Park name is required')
      return
    }

    setIsUploading(true)
    
    try {
      let imageUrl = newPark.imageUrl
      
      // Upload file if selected
      if (selectedFile) {
        try {
          imageUrl = await handleFileUpload(selectedFile)
        } catch (error) {
          toast.error(error instanceof Error ? error.message : 'Failed to upload image')
          setIsUploading(false)
          return
        }
      }

      const response = await fetch('/api/parks', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          ...newPark,
          imageUrl
        }),
      })

      if (response.ok) {
        const createdPark = await response.json()
        setParks([...parks, createdPark])
        setNewPark({ name: '', description: '', imageUrl: '' })
        setSelectedFile(null)
        setIsDialogOpen(false)
        toast.success('Park created successfully!')
      } else {
        const errorData = await response.json()
        toast.error(errorData.error || 'Failed to create park')
      }
    } catch (error) {
      toast.error('Error creating park')
    } finally {
      setIsUploading(false)
    }
  }

  const handleToggleVisited = async (parkId: string, visited: boolean) => {
    try {
      const response = await fetch(`/api/parks/${parkId}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ visited }),
      })

      if (response.ok) {
        const updatedPark = await response.json()
        setParks(parks.map(park => 
          park.id === parkId ? updatedPark : park
        ))
        toast.success(`Park marked as ${visited ? 'visited' : 'not visited'}`)
      } else {
        toast.error('Failed to update park')
      }
    } catch (error) {
      toast.error('Error updating park')
    }
  }

  const handleDeletePark = async (parkId: string) => {
    try {
      const response = await fetch(`/api/parks/${parkId}`, {
        method: 'DELETE',
      })

      if (response.ok) {
        setParks(parks.filter(park => park.id !== parkId))
        toast.success('Park deleted successfully')
      } else {
        toast.error('Failed to delete park')
      }
    } catch (error) {
      toast.error('Error deleting park')
    }
  }

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-gray-900"></div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50 p-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Park Tracker</h1>
          <p className="text-gray-600">Keep track of parks you want to visit and those you've explored</p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium">Total Parks</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{parks.length}</div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium">Visited</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-600">
                {parks.filter(park => park.visited).length}
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium">To Visit</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-blue-600">
                {parks.filter(park => !park.visited).length}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Add Park Button */}
        <div className="mb-6">
          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogTrigger asChild>
              <Button className="w-full md:w-auto">
                <Plus className="mr-2 h-4 w-4" />
                Add New Park
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[425px]">
              <DialogHeader>
                <DialogTitle>Add New Park</DialogTitle>
                <DialogDescription>
                  Create a new park to track in your inventory.
                </DialogDescription>
              </DialogHeader>
              <form onSubmit={handleCreatePark} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="name">Park Name *</Label>
                  <Input
                    id="name"
                    value={newPark.name}
                    onChange={(e) => setNewPark({ ...newPark, name: e.target.value })}
                    placeholder="Enter park name"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="description">Description</Label>
                  <Textarea
                    id="description"
                    value={newPark.description}
                    onChange={(e) => setNewPark({ ...newPark, description: e.target.value })}
                    placeholder="Enter park description"
                    rows={3}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="imageUrl">Image URL</Label>
                  <Input
                    id="imageUrl"
                    value={newPark.imageUrl}
                    onChange={(e) => setNewPark({ ...newPark, imageUrl: e.target.value })}
                    placeholder="Enter image URL"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="file">Or Upload Image</Label>
                  <div className="flex items-center space-x-2">
                    <Input
                      id="file"
                      type="file"
                      accept="image/*"
                      onChange={(e) => {
                        const file = e.target.files?.[0]
                        if (file) {
                          setSelectedFile(file)
                          setNewPark({ ...newPark, imageUrl: '' })
                        }
                      }}
                      className="flex-1"
                    />
                    {selectedFile && (
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        onClick={() => {
                          setSelectedFile(null)
                          const fileInput = document.getElementById('file') as HTMLInputElement
                          if (fileInput) fileInput.value = ''
                        }}
                      >
                        Clear
                      </Button>
                    )}
                  </div>
                  {selectedFile && (
                    <div className="flex items-center space-x-2 text-sm text-gray-600">
                      <ImageIcon className="h-4 w-4" />
                      <span>{selectedFile.name}</span>
                    </div>
                  )}
                </div>
                <div className="flex justify-end space-x-2">
                  <Button type="button" variant="outline" onClick={() => setIsDialogOpen(false)}>
                    Cancel
                  </Button>
                  <Button type="submit" disabled={isUploading}>
                    {isUploading ? (
                      <>
                        <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                        Creating...
                      </>
                    ) : (
                      'Create Park'
                    )}
                  </Button>
                </div>
              </form>
            </DialogContent>
          </Dialog>
        </div>

        {/* Parks Grid */}
        {parks.length === 0 ? (
          <Card className="text-center p-8">
            <CardContent>
              <MapPin className="mx-auto h-12 w-12 text-gray-400 mb-4" />
              <h3 className="text-lg font-semibold mb-2">No parks yet</h3>
              <p className="text-gray-600 mb-4">Start by adding your first park to track!</p>
              <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
                <DialogTrigger asChild>
                  <Button>
                    <Plus className="mr-2 h-4 w-4" />
                    Add Your First Park
                  </Button>
                </DialogTrigger>
              </Dialog>
            </CardContent>
          </Card>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {parks.map((park) => (
              <Card key={park.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                <div className="aspect-video bg-gray-200 relative">
                  {park.imageUrl ? (
                    <img
                      src={park.imageUrl}
                      alt={park.name}
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        e.currentTarget.src = 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=300&fit=crop'
                      }}
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center">
                      <MapPin className="h-12 w-12 text-gray-400" />
                    </div>
                  )}
                  <div className="absolute top-2 right-2">
                    <Badge variant={park.visited ? "default" : "secondary"}>
                      {park.visited ? "Visited" : "To Visit"}
                    </Badge>
                  </div>
                </div>
                <CardHeader>
                  <CardTitle className="flex items-center justify-between">
                    <span>{park.name}</span>
                    <div className="flex items-center space-x-2">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleToggleVisited(park.id, !park.visited)}
                      >
                        {park.visited ? (
                          <CheckCircle className="h-4 w-4 text-green-600" />
                        ) : (
                          <Circle className="h-4 w-4 text-gray-400" />
                        )}
                      </Button>
                    </div>
                  </CardTitle>
                  {park.description && (
                    <CardDescription>{park.description}</CardDescription>
                  )}
                </CardHeader>
                <CardContent>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <Switch
                        checked={park.visited}
                        onCheckedChange={(checked) => handleToggleVisited(park.id, checked)}
                      />
                      <span className="text-sm text-gray-600">
                        {park.visited ? "Visited" : "Not visited"}
                      </span>
                    </div>
                    <Button
                      variant="destructive"
                      size="sm"
                      onClick={() => handleDeletePark(park.id)}
                    >
                      Delete
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}