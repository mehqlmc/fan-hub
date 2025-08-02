import { Search, Grid, User } from "lucide-react";
import { Button } from "@/components/ui/button";

const galleryItems = [
  {
    id: 1,
    title: "Abstract Expressions",
    category: "Modern Art",
    image: "https://images.unsplash.com/photo-1541961017774-22349e4a1262?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400",
    alt: "Abstract modern art with vibrant colors"
  },
  {
    id: 2,
    title: "Portrait Series",
    category: "Photography",
    image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400",
    alt: "Contemporary portrait photography"
  },
  {
    id: 3,
    title: "Sculptural Forms",
    category: "Sculpture",
    image: "https://images.unsplash.com/photo-1578662015628-f296d96afe4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400",
    alt: "Minimalist sculpture in gallery setting"
  },
  {
    id: 4,
    title: "Digital Dreams",
    category: "Digital Art",
    image: "https://images.unsplash.com/photo-1549490349-8643362247b5?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400",
    alt: "Digital art with geometric patterns"
  },
  {
    id: 5,
    title: "Mountain Vistas",
    category: "Landscape",
    image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400",
    alt: "Beautiful mountain landscape photography"
  },
  {
    id: 6,
    title: "Urban Canvas",
    category: "Street Art",
    image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400",
    alt: "Vibrant street art mural"
  },
  {
    id: 7,
    title: "Classical Beauty",
    category: "Fine Art",
    image: "https://images.unsplash.com/photo-1578662015628-f296d96afe4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400",
    alt: "Classical painting with rich colors"
  },
  {
    id: 8,
    title: "Mixed Media",
    category: "Contemporary",
    image: "https://images.unsplash.com/photo-1549490349-8643362247b5?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400",
    alt: "Contemporary mixed media artwork"
  },
  {
    id: 9,
    title: "Modern Lines",
    category: "Architecture",
    image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400",
    alt: "Modern architectural photography"
  },
  {
    id: 10,
    title: "Style Stories",
    category: "Fashion",
    image: "https://images.unsplash.com/photo-1541961017774-22349e4a1262?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400",
    alt: "Artistic fashion photography"
  },
  {
    id: 11,
    title: "Installation Art",
    category: "Conceptual",
    image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400",
    alt: "Modern art installation"
  },
  {
    id: 12,
    title: "Micro Worlds",
    category: "Macro",
    image: "https://images.unsplash.com/photo-1578662015628-f296d96afe4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400",
    alt: "Intricate macro photography"
  },
  {
    id: 13,
    title: "Ocean Depths",
    category: "Nature",
    image: "https://images.unsplash.com/photo-1549490349-8643362247b5?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400",
    alt: "Underwater photography"
  },
  {
    id: 14,
    title: "City Lights",
    category: "Urban",
    image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400",
    alt: "Night cityscape photography"
  },
  {
    id: 15,
    title: "Botanical Studies",
    category: "Nature",
    image: "https://images.unsplash.com/photo-1541961017774-22349e4a1262?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400",
    alt: "Detailed botanical photography"
  },
  {
    id: 16,
    title: "Color Theory",
    category: "Abstract",
    image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400",
    alt: "Abstract color composition"
  },
  {
    id: 17,
    title: "Texture Play",
    category: "Material",
    image: "https://images.unsplash.com/photo-1578662015628-f296d96afe4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400",
    alt: "Textural art study"
  },
  {
    id: 18,
    title: "Light Studies",
    category: "Photography",
    image: "https://images.unsplash.com/photo-1549490349-8643362247b5?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400",
    alt: "Creative lighting photography"
  }
];

export default function Gallery() {
  const handleGalleryItemClick = (item: typeof galleryItems[0]) => {
    console.log('Gallery item clicked:', item);
    // TODO: Implement modal or detailed view
  };

  return (
    <div className="page-transition min-h-screen bg-white">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <div className="h-10 w-10 of-gradient rounded-xl flex items-center justify-center">
                <span className="text-white text-lg font-bold">OF</span>
              </div>
              <h1 className="ml-3 text-xl font-semibold text-gray-900">Gallery</h1>
            </div>
            
            <div className="flex items-center space-x-4">
              <Button
                variant="ghost"
                size="sm"
                className="p-2 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-lg transition duration-200"
              >
                <Search className="h-5 w-5" />
              </Button>
              <Button
                variant="ghost"
                size="sm"
                className="p-2 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-lg transition duration-200"
              >
                <Grid className="h-5 w-5" />
              </Button>
              <div className="h-8 w-8 of-gradient rounded-full flex items-center justify-center">
                <User className="h-4 w-4 text-white" />
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Gallery Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Featured Content</h2>
          <p className="text-gray-600">Discover amazing art and photography from our creators</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {galleryItems.map((item) => (
            <div
              key={item.id}
              className="gallery-item bg-white rounded-2xl shadow-md overflow-hidden cursor-pointer"
              onClick={() => handleGalleryItemClick(item)}
            >
              <div className="aspect-square overflow-hidden">
                <img
                  src={item.image}
                  alt={item.alt}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                  loading="lazy"
                />
              </div>
              <div className="p-4">
                <h3 className="font-semibold text-gray-900 text-sm">{item.title}</h3>
                <p className="text-gray-600 text-xs mt-1">{item.category}</p>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
