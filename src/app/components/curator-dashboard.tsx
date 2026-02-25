import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from './ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from './ui/table';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';
import { Checkbox } from './ui/checkbox';
import { mockExhibitions, mockArtworks } from '../data/artworks';
import { Palette, Calendar, Image, Plus, Lightbulb } from 'lucide-react';

export function CuratorDashboard() {
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [selectedArtworks, setSelectedArtworks] = useState<string[]>([]);

  // Filter exhibitions for current curator (mock)
  const curatorExhibitions = mockExhibitions.filter(e => e.curatorId === 'curator1');

  const stats = {
    totalExhibitions: curatorExhibitions.length,
    activeExhibitions: curatorExhibitions.filter(e => new Date(e.endDate) > new Date()).length,
    totalArtworks: curatorExhibitions.reduce((sum, ex) => sum + ex.artworkIds.length, 0),
    availableArtworks: mockArtworks.filter(a => a.status === 'available').length
  };

  const toggleArtwork = (id: string) => {
    setSelectedArtworks(prev =>
      prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]
    );
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-4xl text-gray-900 mb-2">Curator Dashboard</h1>
          <p className="text-gray-600">Organize exhibitions and provide insights on artworks</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-500 mb-1">Total Exhibitions</p>
                  <p className="text-3xl font-semibold text-gray-900">{stats.totalExhibitions}</p>
                </div>
                <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                  <Palette className="w-6 h-6 text-purple-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-500 mb-1">Active Exhibitions</p>
                  <p className="text-3xl font-semibold text-gray-900">{stats.activeExhibitions}</p>
                </div>
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                  <Calendar className="w-6 h-6 text-blue-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-500 mb-1">Curated Artworks</p>
                  <p className="text-3xl font-semibold text-gray-900">{stats.totalArtworks}</p>
                </div>
                <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                  <Image className="w-6 h-6 text-green-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-500 mb-1">Available Artworks</p>
                  <p className="text-3xl font-semibold text-gray-900">{stats.availableArtworks}</p>
                </div>
                <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
                  <Lightbulb className="w-6 h-6 text-orange-600" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Content */}
        <Tabs defaultValue="exhibitions">
          <TabsList className="mb-6">
            <TabsTrigger value="exhibitions">My Exhibitions</TabsTrigger>
            <TabsTrigger value="artworks">Available Artworks</TabsTrigger>
            <TabsTrigger value="insights">Curator Insights</TabsTrigger>
          </TabsList>

          {/* My Exhibitions */}
          <TabsContent value="exhibitions">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>My Exhibitions</CardTitle>
                    <CardDescription>Manage your curated exhibitions</CardDescription>
                  </div>
                  <Dialog open={isCreateOpen} onOpenChange={setIsCreateOpen}>
                    <DialogTrigger asChild>
                      <Button>
                        <Plus className="w-4 h-4 mr-2" />
                        Create Exhibition
                      </Button>
                    </DialogTrigger>
                    <DialogContent className="max-w-3xl max-h-[80vh] overflow-y-auto">
                      <DialogHeader>
                        <DialogTitle>Create New Exhibition</DialogTitle>
                        <DialogDescription>Curate a new exhibition from available artworks</DialogDescription>
                      </DialogHeader>
                      <div className="space-y-4">
                        <div className="space-y-2">
                          <Label htmlFor="ex-title">Exhibition Title</Label>
                          <Input id="ex-title" placeholder="Enter exhibition title" />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="ex-description">Description</Label>
                          <Textarea id="ex-description" rows={3} placeholder="Describe the exhibition theme and concept..." />
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                          <div className="space-y-2">
                            <Label htmlFor="start-date">Start Date</Label>
                            <Input id="start-date" type="date" />
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="end-date">End Date</Label>
                            <Input id="end-date" type="date" />
                          </div>
                        </div>
                        <div className="space-y-2">
                          <Label>Select Artworks ({selectedArtworks.length} selected)</Label>
                          <div className="border rounded-lg max-h-64 overflow-y-auto">
                            {mockArtworks.filter(a => a.status === 'available').map(artwork => (
                              <div key={artwork.id} className="flex items-center gap-3 p-3 hover:bg-gray-50 border-b last:border-b-0">
                                <Checkbox
                                  checked={selectedArtworks.includes(artwork.id)}
                                  onCheckedChange={() => toggleArtwork(artwork.id)}
                                />
                                <div className="flex-1">
                                  <p className="font-medium text-sm text-gray-900">{artwork.title}</p>
                                  <p className="text-xs text-gray-600">{artwork.artist} • {artwork.year}</p>
                                </div>
                                <Badge variant="outline">{artwork.category}</Badge>
                              </div>
                            ))}
                          </div>
                        </div>
                        <div className="flex gap-3 justify-end">
                          <Button variant="outline" onClick={() => setIsCreateOpen(false)}>Cancel</Button>
                          <Button onClick={() => setIsCreateOpen(false)}>Create Exhibition</Button>
                        </div>
                      </div>
                    </DialogContent>
                  </Dialog>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {curatorExhibitions.map(exhibition => (
                    <Card key={exhibition.id}>
                      <CardContent className="p-4">
                        <div className="flex items-start justify-between mb-3">
                          <div>
                            <h3 className="font-semibold text-gray-900 mb-1">{exhibition.title}</h3>
                            <p className="text-sm text-gray-600">{exhibition.description}</p>
                          </div>
                          <Badge variant={new Date(exhibition.endDate) > new Date() ? 'default' : 'secondary'}>
                            {new Date(exhibition.endDate) > new Date() ? 'Active' : 'Ended'}
                          </Badge>
                        </div>
                        <div className="flex items-center gap-6 text-sm text-gray-600">
                          <div className="flex items-center gap-2">
                            <Calendar className="w-4 h-4" />
                            <span>{new Date(exhibition.startDate).toLocaleDateString()} - {new Date(exhibition.endDate).toLocaleDateString()}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Image className="w-4 h-4" />
                            <span>{exhibition.artworkIds.length} artworks</span>
                          </div>
                        </div>
                        <div className="flex gap-2 mt-4">
                          <Button variant="outline" size="sm">Edit</Button>
                          <Button variant="outline" size="sm">View Details</Button>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Available Artworks */}
          <TabsContent value="artworks">
            <Card>
              <CardHeader>
                <CardTitle>Available Artworks</CardTitle>
                <CardDescription>Browse artworks available for curation</CardDescription>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Title</TableHead>
                      <TableHead>Artist</TableHead>
                      <TableHead>Category</TableHead>
                      <TableHead>Year</TableHead>
                      <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {mockArtworks.filter(a => a.status === 'available').map(artwork => (
                      <TableRow key={artwork.id}>
                        <TableCell className="font-medium">{artwork.title}</TableCell>
                        <TableCell>{artwork.artist}</TableCell>
                        <TableCell><Badge variant="outline">{artwork.category}</Badge></TableCell>
                        <TableCell>{artwork.year}</TableCell>
                        <TableCell className="text-right">
                          <Button variant="ghost" size="sm">Add to Exhibition</Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Curator Insights */}
          <TabsContent value="insights">
            <Card>
              <CardHeader>
                <CardTitle>Curator Insights</CardTitle>
                <CardDescription>Add educational content and context to artworks</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="artwork-select">Select Artwork</Label>
                  <Input id="artwork-select" placeholder="Search artworks..." />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="insight-title">Insight Title</Label>
                  <Input id="insight-title" placeholder="E.g., Historical Context" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="insight-content">Insight Content</Label>
                  <Textarea 
                    id="insight-content" 
                    rows={6} 
                    placeholder="Provide educational context, historical background, or artistic analysis..."
                  />
                </div>
                <Button>
                  <Lightbulb className="w-4 h-4 mr-2" />
                  Publish Insight
                </Button>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
