import { Search, Bell, ChevronLeft, Home, Droplets, ShoppingCart, User, Heart, Calendar, Facebook, Instagram, Twitter } from 'lucide-react';
import { Input } from './ui/input';
import { ImageWithFallback } from './figma/ImageWithFallback';
import exampleImage from 'figma:asset/b6000a6e439145a8dfcffb95df9aa489bdbc00ae.png';

interface RestaurantData {
  id: number;
  name: string;
  description: string;
  location: string;
  image: string;
  phone?: string;
  schedule?: {
    day: string;
    hours: string;
  }[];
}

interface RestaurantInfoScreenProps {
  onNavigateBack: () => void;
  onNavigateToReservation: () => void;
  restaurant: RestaurantData;
}

export function RestaurantInfoScreen({ onNavigateBack, onNavigateToReservation, restaurant }: RestaurantInfoScreenProps) {
  // Horarios por defecto si no se proporcionan
  const schedule = restaurant.schedule || [
    { day: 'Lunes', hours: '12:00 - 23:00' },
    { day: 'Martes', hours: '12:00 - 23:00' },
    { day: 'Miércoles', hours: '12:00 - 23:00' },
    { day: 'Jueves', hours: '12:00 - 23:00' },
    { day: 'Viernes', hours: '12:00 - 00:00' },
    { day: 'Sábado', hours: '12:00 - 00:00' },
    { day: 'Domingo', hours: '12:00 - 22:00' }
  ];

  const phone = restaurant.phone || '+57 322 750 1226';

  return (
    <div className="h-screen flex flex-col bg-white overflow-hidden">
      {/* Status Bar */}
      <div className="bg-gradient-to-r from-yellow-400 to-orange-500 px-4 pt-3 pb-2 flex-shrink-0">
        <div className="flex justify-between items-center">
          <span className="text-white">9:41</span>
          <div className="flex gap-1">
            <div className="w-4 h-3 bg-white/70 rounded-sm"></div>
            <div className="w-4 h-3 bg-white/70 rounded-sm"></div>
            <div className="w-4 h-3 bg-white rounded-sm"></div>
          </div>
        </div>
      </div>

      {/* Header */}
      <div className="bg-gradient-to-r from-yellow-400 to-orange-500 rounded-b-[40px] pb-6 flex-shrink-0">
        <div className="px-4">
          <div className="flex items-center gap-3">
            <button 
              onClick={onNavigateBack}
              className="w-10 h-10 flex items-center justify-center flex-shrink-0"
            >
              <ChevronLeft className="w-7 h-7 text-white" />
            </button>
            
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <Input
                placeholder="Buscar"
                className="pl-10 bg-white border-0 rounded-full h-12 shadow-sm"
              />
            </div>
            
            <div className="relative flex-shrink-0">
              <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-sm">
                <Bell className="w-6 h-6 text-gray-700" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 overflow-y-auto px-4 pb-32">
        {/* Restaurant Image */}
        <div className="relative rounded-3xl overflow-hidden mt-6 shadow-lg">
          <div className="aspect-[16/9]">
            <ImageWithFallback
              src={restaurant.image}
              alt={restaurant.name}
              className="w-full h-full object-cover"
            />
          </div>
          <button className="absolute top-4 right-4 w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-lg">
            <Heart className="w-6 h-6 text-gray-600" />
          </button>
        </div>

        {/* Restaurant Info */}
        <div className="mt-6">
          <h1 className="text-gray-800 text-2xl mb-2">{restaurant.name}</h1>
          <p className="text-gray-500 mb-2">{restaurant.description}</p>
          <p className="text-orange-500 text-lg mb-4">{restaurant.location}</p>

          {/* Social Media Icons */}
          <div className="flex gap-3 mb-6">
            <button className="w-10 h-10 bg-orange-500 rounded-full flex items-center justify-center">
              <Facebook className="w-5 h-5 text-white" fill="white" />
            </button>
            <button className="w-10 h-10 bg-orange-500 rounded-full flex items-center justify-center">
              <Instagram className="w-5 h-5 text-white" />
            </button>
            <button className="w-10 h-10 bg-orange-500 rounded-full flex items-center justify-center">
              <Twitter className="w-5 h-5 text-white" fill="white" />
            </button>
            <button className="w-10 h-10 bg-orange-500 rounded-full flex items-center justify-center">
              <svg className="w-5 h-5 text-white" viewBox="0 0 24 24" fill="currentColor">
                <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z"/>
              </svg>
            </button>
          </div>
        </div>

        {/* Schedule Section */}
        <div className="mb-6">
          <h2 className="text-gray-800 text-xl mb-4">Horario</h2>
          <div className="space-y-3">
            {schedule.map((item, index) => (
              <div key={index} className="flex justify-between items-center">
                <span className="text-gray-700 w-24">{item.day}</span>
                <span className="text-gray-600">{item.hours}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Contact Section */}
        <div className="mb-6">
          <h2 className="text-gray-800 text-xl mb-4">Contacto</h2>
          <p className="text-gray-700">{phone}</p>
        </div>

        {/* Map Section */}
        <div className="mb-6 rounded-2xl overflow-hidden shadow-md">
          <div className="aspect-[16/9] bg-gray-200">
            <iframe
              width="100%"
              height="100%"
              frameBorder="0"
              style={{ border: 0 }}
              src={`https://www.openstreetmap.org/export/embed.html?bbox=-74.0651%2C4.6551%2C-74.0551%2C4.6651&layer=mapnik&marker=4.6601%2C-74.0601`}
              allowFullScreen
            />
          </div>
        </div>

        {/* Reserve Button */}
        <button
          onClick={onNavigateToReservation}
          className="w-full bg-gradient-to-r from-orange-500 to-orange-600 text-white rounded-full py-4 flex items-center justify-center gap-2 shadow-lg mb-6"
        >
          <Calendar className="w-6 h-6" />
          <span className="text-lg">Agendar</span>
        </button>
      </div>

      {/* Bottom Navigation */}
      <div className="flex-shrink-0 bg-gradient-to-r from-yellow-400 to-orange-500 px-4 py-4 fixed bottom-0 left-0 right-0">
        <div className="flex justify-around items-center max-w-md mx-auto">
          <button className="flex flex-col items-center">
            <div className="w-10 h-10 rounded-full flex items-center justify-center mb-1">
              <Home className="w-7 h-7 text-white" />
            </div>
          </button>
          
          <button className="flex flex-col items-center">
            <Droplets className="w-7 h-7 text-white mb-1" />
          </button>
          
          <button className="flex flex-col items-center">
            <ShoppingCart className="w-7 h-7 text-white mb-1" />
          </button>
          
          <button className="flex flex-col items-center">
            <User className="w-7 h-7 text-white mb-1" />
          </button>
        </div>
      </div>
    </div>
  );
}