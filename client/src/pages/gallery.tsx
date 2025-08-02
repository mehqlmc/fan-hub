import { Search, Grid, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import fanImage1 from "@assets/ChatGPT Image Aug 2, 2025, 12_44_26 PM_1754120544566.png";
import fanImage2 from "@assets/imagssssssses_1754120522786.jpg";
import fanImage3 from "@assets/pedofan_1754120522787.jpg";
import fanImage4 from "@assets/ushaaaaaajpg_1754120522787.jpg";
import fanImage5 from "@assets/ddddd_1754120522788.jpg";
import fanImage6 from "@assets/imagssses_1754120522788.jpg";
import fanImage7 from "@assets/imagses_1754120522789.jpg";
import fanImage8 from "@assets/images_1754120522789.jpg";
import slayFan from "@assets/ChatGPT Image Aug 2, 2025, 02_49_09 PM_1754126367956.png";

const galleryItems = [
  {
    id: 1,
    title: "THE 𝐁𝐄𝐀𝐂𝐇 FAN",
    category: "BEECHING ART",
    price: "$69",
    image: fanImage1,
    alt: "The Beach Fan"
  },
  {
    id: 2,
    title: "THE 𝑺𝑳𝑨𝒀 FAN 💅",
    category: "For THE QUEENS out there ✨",
    price: "$77",
    image: slayFan,
    alt: "Rainbow gradient ceiling fan"
  },
  {
    id: 3,
    title: "𝗣𝗘𝗗𝗢FAN",
    category: "WARRANTY UPTO 18 YEARS",
    price: "$16",
    image: fanImage3,
    alt: "White ceiling fan"
  },
  {
    id: 4,
    title: "THEKUMOOTIL USHA",
    category: "SIGNATURE SERIES",
    price: "$5",
    image: fanImage4,
    alt: "Usha ceiling fan"
  },
  {
    id: 5,
    title: "karipoor SOFIA",
    category: "Biggest RUNWAY Any plane Has Seen",
    price: "$220",
    image: fanImage5,
    alt: "Dark ceiling fan"
  },
  {
    id: 6,
    title: "DOWN TOWN",
    category: "EXTRA CHROMOSOME FOR SMOOTH ROTATION",
    price: "XX$",
    image: fanImage6,
    alt: "Industrial style fan"
  },
  {
    id: 7,
    title: "WOOD FINISH",
    category: "Furnished by the 𝗛𝗔𝗥𝗗𝗘𝗦𝗧 wood OUT THERE!!!",
    price: "$360",
    image: fanImage7,
    alt: "Wooden blade ceiling fan"
  },
  {
    id: 8,
    title: "DARK KNIGHT",
    category: "EXTRA 𝗣𝗥𝗢𝗧𝗘𝗖𝗧𝗜𝗢𝗡",
    price: "$499",
    image: fanImage8,
    alt: "Wall mounted fan"
  },
  {
    id: 9,
    title: "TANNED DIVA",
    category: "PREMIUM COLLECTION",
    price: "$96",
    image: fanImage2,
    alt: "Golden ceiling fan"
  },
  {
    id: 10,
    title: "𝗣𝗘𝗗𝗢FAN",
    category: "WARRANTY UPTO 18 YEARS",
    price: "$16",
    image: fanImage3,
    alt: "White ceiling fan"
  },
  {
    id: 11,
    title: "THEKUMOOTIL USHA",
    category: "SIGNATURE SERIES",
    price: "$5",
    image: fanImage4,
    alt: "Usha ceiling fan"
  },
  {
    id: 12,
    title: "karipoor SOFIA",
    category: "Biggest RUNWAY Any plane Has Seen",
    price: "$220",
    image: fanImage5,
    alt: "Dark ceiling fan"
  },
  {
    id: 13,
    title: "DOWN TOWN",
    category: "EXTRA CHROMOSOME FOR SMOOTH ROTATION",
    price: "XX$",
    image: fanImage6,
    alt: "Industrial style fan"
  },
  {
    id: 14,
    title: "WOOD FINISH",
    category: "Furnished by the 𝗛𝗔𝗥𝗗𝗘𝗦𝗧 wood OUT THERE!!!",
    price: "$360",
    image: fanImage7,
    alt: "Wooden blade ceiling fan"
  },
  {
    id: 15,
    title: "DARK KNIGHT",
    category: "EXTRA 𝗣𝗥𝗢𝗧𝗘𝗖𝗧𝗜𝗢𝗡",
    price: "$499",
    image: fanImage8,
    alt: "Wall mounted fan"
  },
  {
    id: 16,
    title: "THE 𝐁𝐄𝐀𝐂𝐇 FAN",
    category: "BEECHING ART",
    price: "$69",
    image: fanImage1,
    alt: "The Beach Fan"
  },
  {
    id: 17,
    title: "THE 𝑺𝑳𝑨𝒀 FAN 💅",
    category: "For THE QUEENS out there ✨",
    price: "$77",
    image: slayFan,
    alt: "Rainbow gradient ceiling fan"
  },
  {
    id: 18,
    title: "𝗣𝗘𝗗𝗢FAN",
    category: "WARRANTY UPTO 18 YEARS",
    price: "$16",
    image: fanImage3,
    alt: "White ceiling fan"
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
          <h2 className="text-2xl font-bold text-gray-900 mb-2">🔥 Hottest Fans 🔥</h2>
          <p className="text-gray-600">Satisfy your never ending 𝗙𝗔𝗡tasies....</p>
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
                <p className="text-blue-600 font-bold text-lg mt-2 bg-blue-50 px-3 py-1 rounded-lg inline-block">{item.price}</p>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
