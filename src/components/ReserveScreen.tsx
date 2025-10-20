import { Search, Bell, ChevronLeft, Home, Droplets, ShoppingCart, User, Heart, Mic } from 'lucide-react';
import { Input } from './ui/input';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { BottomNav } from './BottomNav';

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

interface ReserveScreenProps {
  onNavigateBack: () => void;
  onSelectRestaurant: (restaurant: RestaurantData) => void;
  onNavigateToOffers?: () => void;
  onNavigateToProfile?: () => void;
}

export function ReserveScreen({ onNavigateBack, onSelectRestaurant, onNavigateToOffers, onNavigateToProfile }: ReserveScreenProps) {
  const categories = ['China', 'Mexicana', 'Perro', 'Pizza'];
  
  const popularRestaurants: RestaurantData[] = [
    {
      id: 1,
      name: 'Burger Bros',
      description: 'Comida rápida, hamburguesas',
      location: 'Zona T, Bogotá',
      image: 'https://images.unsplash.com/photo-1669131196140-49591336b13e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyZXN0YXVyYW50JTIwaW50ZXJpb3IlMjBtb2Rlcm58ZW58MXx8fHwxNzYwNzMyODY5fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      phone: '+57 322 750 1226',
      schedule: [
        { day: 'Lunes', hours: '12:00 - 23:00' },
        { day: 'Martes', hours: '12:00 - 23:00' },
        { day: 'Miércoles', hours: '12:00 - 23:00' },
        { day: 'Jueves', hours: '12:00 - 23:00' },
        { day: 'Viernes', hours: '12:00 - 00:00' },
        { day: 'Sábado', hours: '12:00 - 00:00' },
        { day: 'Domingo', hours: '12:00 - 22:00' }
      ]
    },
    {
      id: 2,
      name: 'Taco Rápido',
      description: 'Mexicana, tacos y burritos',
      location: 'Centro H, Cartagena',
      image: 'https://images.unsplash.com/photo-1679860965167-622afce2393c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyZXN0YXVyYW50JTIwdGVycmFjZXxlbnwxfHx8fDE3NjA4MTk4NTN8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      phone: '+57 315 890 4567'
    },
    {
      id: 3,
      name: 'Pizza Street',
      description: 'Italiana, pizza artesanal',
      location: 'El Poblado, Medellín',
      image: 'https://images.unsplash.com/photo-1563245738-9169ff58eccf?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwaXp6YSUyMHJlc3RhdXJhbnR8ZW58MXx8fHwxNzYwODAyNzc2fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      phone: '+57 304 567 8901'
    },
    {
      id: 4,
      name: 'Dog House',
      description: 'Comida rápida, hot dogs gourmet',
      location: 'Chapinero, Bogotá',
      image: 'https://images.unsplash.com/photo-1598214782245-ff38c734e291?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxob3QlMjBkb2clMjBzdGFuZHxlbnwxfHx8fDE3NjA4MTk4NTN8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      phone: '+57 301 234 5678'
    }
  ];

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
          <h1 className="text-white text-2xl mb-4">¿Donde quieres comer hoy?</h1>
          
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
                placeholder="Buscar comida"
                className="pl-10 pr-12 bg-white border-0 rounded-full h-12 shadow-sm"
              />
              <button className="absolute right-3 top-1/2 transform -translate-y-1/2">
                <Mic className="w-5 h-5 text-gray-400" />
              </button>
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
      <div className="flex-1 overflow-y-auto px-4 pb-24">
        {/* Categories */}
        <div className="flex gap-3 mt-6 mb-6 overflow-x-auto">
          {categories.map((category) => (
            <button
              key={category}
              className="px-6 py-2 border-2 border-orange-500 text-orange-500 rounded-full whitespace-nowrap flex-shrink-0 hover:bg-orange-50 transition-colors"
            >
              {category}
            </button>
          ))}
        </div>

        {/* Popular Restaurants */}
        <div>
          <h2 className="text-gray-800 text-xl mb-4">Restaurantes populares</h2>
          
          <div className="grid grid-cols-2 gap-4">
            {popularRestaurants.map((restaurant) => (
              <div 
                key={restaurant.id} 
                className="bg-white rounded-2xl overflow-hidden shadow-md cursor-pointer"
                onClick={() => onSelectRestaurant(restaurant)}
              >
                <div className="relative aspect-[4/3]">
                  <ImageWithFallback
                    src={restaurant.image}
                    alt={restaurant.name}
                    className="w-full h-full object-cover"
                  />
                  <button 
                    className="absolute top-2 right-2 w-8 h-8 bg-white rounded-full flex items-center justify-center shadow-md"
                    onClick={(e) => {
                      e.stopPropagation();
                    }}
                  >
                    <Heart className="w-5 h-5 text-gray-600" />
                  </button>
                </div>
                <div className="p-3">
                  <h3 className="text-gray-800 mb-1">{restaurant.name}</h3>
                  <p className="text-gray-500 text-sm mb-1">{restaurant.description}</p>
                  <p className="text-orange-500 text-sm">{restaurant.location}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Navigation */}
      <BottomNav
        currentScreen="home"
        onNavigateHome={onNavigateBack}
        onNavigateOffers={onNavigateToOffers || (() => {})}
        onNavigateProfile={onNavigateToProfile || (() => {})}
      />
    </div>
  );
}