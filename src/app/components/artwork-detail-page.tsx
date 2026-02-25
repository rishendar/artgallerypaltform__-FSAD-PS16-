import { useParams, useNavigate } from 'react-router';
import { mockArtworks } from '../data/artworks';
import { Button } from './ui/button';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';
import { Separator } from './ui/separator';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { ArrowLeft, ShoppingCart, Heart, Share2, Calendar, Ruler, Palette } from 'lucide-react';
import { motion } from 'motion/react';

export function ArtworkDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const artwork = mockArtworks.find(a => a.id === id);

  if (!artwork) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl text-gray-900 mb-2">Artwork Not Found</h2>
          <p className="text-gray-600 mb-4">The artwork you're looking for doesn't exist.</p>
          <Button onClick={() => navigate('/gallery')}>Back to Gallery</Button>
        </div>
      </div>
    );
  }

  const imageUrls = [
    'https://images.unsplash.com/photo-1700405084579-d093cb3adb80?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhYnN0cmFjdCUyMGxhbmRzY2FwZSUyMHBhaW50aW5nfGVufDF8fHx8MTc3MTk0MTkwMnww&ixlib=rb-4.1.0&q=80&w=1080',
    'https://images.unsplash.com/photo-1693068111691-9386bbd397f7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx1cmJhbiUyMGNpdHlzY2FwZSUyMGFydHxlbnwxfHx8fDE3NzE5NDE5MDN8MA&ixlib=rb-4.1.0&q=80&w=1080',
    'https://images.unsplash.com/photo-1688241319063-f4d2632b707f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwY3VsdHVyYWwlMjBhcnR8ZW58MXx8fHwxNzcxOTQxOTAzfDA&ixlib=rb-4.1.0&q=80&w=1080',
    'https://images.unsplash.com/photo-1743965127369-6e28d86e2460?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhYnN0cmFjdCUyMGdlb21ldHJpYyUyMGFydHxlbnwxfHx8fDE3NzE5MTAzMjl8MA&ixlib=rb-4.1.0&q=80&w=1080',
    'https://images.unsplash.com/photo-1631607608345-598c70e0410b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtZWRpdGVycmFuZWFuJTIwY29hc3RhbCUyMHNjZW5lfGVufDF8fHx8MTc3MTk0MTkwNHww&ixlib=rb-4.1.0&q=80&w=1080',
    'https://images.unsplash.com/photo-1766802981859-2d21c8c83a40?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtaW5pbWFsaXN0JTIwemVuJTIwYXJ0fGVufDF8fHx8MTc3MTk0MTkwNHww&ixlib=rb-4.1.0&q=80&w=1080',
    'https://images.unsplash.com/photo-1761328762319-e6da55cb18a2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmR1c3RyaWFsJTIwbWV0YWwlMjBzY3VscHR1cmV8ZW58MXx8fHwxNzcxOTQxOTA1fDA&ixlib=rb-4.1.0&q=80&w=1080',
    'https://images.unsplash.com/photo-1579783901837-c78c2310be05?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxib3RhbmljYWwlMjBmbG9yYWwlMjBwYWludGluZ3xlbnwxfHx8fDE3NzE5NDE5MDV8MA&ixlib=rb-4.1.0&q=80&w=1080'
  ];

  const artworkIndex = mockArtworks.findIndex(a => a.id === id);
  const imageUrl = imageUrls[artworkIndex] || imageUrls[0];

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-7xl mx-auto">
        <Button variant="ghost" onClick={() => navigate('/gallery')} className="mb-6">
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Gallery
        </Button>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Card className="overflow-hidden">
              <div className="aspect-[4/3] bg-gray-100">
                <ImageWithFallback
                  src={imageUrl}
                  alt={artwork.title}
                  className="w-full h-full object-cover"
                />
              </div>
            </Card>
          </motion.div>

          {/* Details */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="space-y-6"
          >
            <div>
              <div className="flex items-start justify-between mb-3">
                <div>
                  <h1 className="text-3xl text-gray-900 mb-2">{artwork.title}</h1>
                  <p className="text-xl text-gray-600">{artwork.artist}</p>
                </div>
                <Badge variant={artwork.status === 'available' ? 'default' : artwork.status === 'sold' ? 'secondary' : 'outline'} className="text-sm">
                  {artwork.status}
                </Badge>
              </div>
              <p className="text-3xl font-semibold text-purple-600">${artwork.price.toLocaleString()}</p>
            </div>

            <Separator />

            {/* Quick Info */}
            <div className="grid grid-cols-2 gap-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                  <Calendar className="w-5 h-5 text-purple-600" />
                </div>
                <div>
                  <p className="text-xs text-gray-500">Year</p>
                  <p className="font-medium text-gray-900">{artwork.year}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                  <Palette className="w-5 h-5 text-blue-600" />
                </div>
                <div>
                  <p className="text-xs text-gray-500">Medium</p>
                  <p className="font-medium text-gray-900">{artwork.medium}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                  <Ruler className="w-5 h-5 text-green-600" />
                </div>
                <div>
                  <p className="text-xs text-gray-500">Dimensions</p>
                  <p className="font-medium text-gray-900">{artwork.dimensions}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center">
                  <Palette className="w-5 h-5 text-orange-600" />
                </div>
                <div>
                  <p className="text-xs text-gray-500">Category</p>
                  <p className="font-medium text-gray-900">{artwork.category}</p>
                </div>
              </div>
            </div>

            <Separator />

            {/* Description */}
            <div>
              <h3 className="font-semibold text-gray-900 mb-2">Description</h3>
              <p className="text-gray-600 leading-relaxed">{artwork.description}</p>
            </div>

            {/* Cultural History */}
            <div className="bg-purple-50 rounded-lg p-4">
              <h3 className="font-semibold text-gray-900 mb-2">Cultural History</h3>
              <p className="text-sm text-gray-700 leading-relaxed">{artwork.culturalHistory}</p>
            </div>

            {/* Actions */}
            <div className="flex gap-3">
              {artwork.status === 'available' && (
                <Button className="flex-1">
                  <ShoppingCart className="w-4 h-4 mr-2" />
                  Purchase
                </Button>
              )}
              <Button variant="outline">
                <Heart className="w-4 h-4 mr-2" />
                Save
              </Button>
              <Button variant="outline">
                <Share2 className="w-4 h-4 mr-2" />
                Share
              </Button>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
