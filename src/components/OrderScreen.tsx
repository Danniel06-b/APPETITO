import { Search, Bell, ChevronLeft, Home, Droplets, ShoppingCart, User, Heart, Mic } from 'lucide-react';
import { Input } from './ui/input';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { BottomNav } from './BottomNav';

interface OrderScreenProps {
  onNavigateBack: () => void;
  onSelectDish: (dish: {
    id: number;
    name: string;
    price: string;
    restaurant: string;
    image: string;
    description?: string;
  }) => void;
  onNavigateToOffers?: () => void;
  onNavigateToProfile?: () => void;
}

export function OrderScreen({ onNavigateBack, onSelectDish, onNavigateToOffers, onNavigateToProfile }: OrderScreenProps) {
  const categories = ['China', 'Mexicana', 'Perro', 'Pizza'];
  
  const popularDishes = [
    {
      id: 1,
      name: 'Big Boss Burger',
      price: '$ 26.500',
      restaurant: 'Burger Bros',
      image: 'https://images.unsplash.com/photo-1688246780164-00c01647e78c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXJnZXIlMjBmb29kfGVufDF8fHx8MTc2MDgwOTM2OXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'
    },
    {
      id: 2,
      name: 'Salchipapa Moster',
      price: '$ 45.000',
      restaurant: 'El Calvo',
      image: 'https://images.unsplash.com/photo-1669624272709-c5b91f66b1b7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxuYWNob3MlMjBjaGVlc2V8ZW58MXx8fHwxNzYwNzExMDQ2fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'
    },
    {
      id: 3,
      name: 'Arepa Rellena',
      price: '$ 12.000',
      restaurant: 'La Arepería',
      image: 'https://images.unsplash.com/photo-1607013251379-e6eecfffe234?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzYW5kd2ljaCUyMGJ1cmdlcnxlbnwxfHx8fDE3NjA4MTk4NTJ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'
    },
    {
      id: 4,
      name: 'Empanadas',
      price: '$ 700',
      restaurant: 'Mi Rey',
      image: 'https://images.unsplash.com/photo-1646314230198-e27c375e1a2a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbXBhbmFkYXMlMjBmb29kfGVufDF8fHx8MTc2MDc1ODAzNHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'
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
          <h1 className="text-white text-2xl mb-4">¿Qué quieres pedir?</h1>
          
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

        {/* Popular Dishes */}
        <div>
          <h2 className="text-gray-800 text-xl mb-4">Platos populares</h2>
          
          <div className="grid grid-cols-2 gap-4">
            {popularDishes.map((dish) => (
              <div 
                key={dish.id} 
                onClick={() => onSelectDish(dish)}
                className="bg-white rounded-2xl overflow-hidden shadow-md cursor-pointer active:scale-95 transition-transform"
              >
                <div className="relative aspect-[4/3]">
                  <ImageWithFallback
                    src={dish.image}
                    alt={dish.name}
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
                  <h3 className="text-gray-800 mb-1">{dish.name}</h3>
                  <p className="text-orange-500 mb-1">{dish.price}</p>
                  <p className="text-gray-500 text-sm">{dish.restaurant}</p>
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
