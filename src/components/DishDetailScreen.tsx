import { Search, Bell, ChevronLeft, Home, Droplets, ShoppingCart, User, Heart } from 'lucide-react';
import { Input } from './ui/input';
import { Button } from './ui/button';

interface DishDetailScreenProps {
  onNavigateBack: () => void;
  onAddToCart: () => void;
  dish: {
    id: number;
    name: string;
    price: string;
    restaurant: string;
    image: string;
    description?: string;
  };
}

export function DishDetailScreen({ onNavigateBack, onAddToCart, dish }: DishDetailScreenProps) {
  const description = dish.description || 'Hamburguesa de 150g, queso cheddar, tocineta, ripio y salsas';

  return (
    <div className="h-screen flex flex-col bg-gray-50 overflow-hidden">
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
      <div className="bg-gradient-to-r from-yellow-400 to-orange-500 pb-6 flex-shrink-0">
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
                className="pl-10 pr-4 bg-white border-0 rounded-full h-12 shadow-sm"
              />
            </div>
            
            <div className="relative flex-shrink-0">
              <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-sm">
                <Bell className="w-6 h-6 text-gray-700" />
              </div>
              <div className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 rounded-full flex items-center justify-center">
                <span className="text-white text-xs">1</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 overflow-y-auto px-4 pb-24">
        {/* Dish Image */}
        <div className="relative -mt-4 mb-4">
          <div className="bg-gradient-to-b from-gray-800 to-gray-900 rounded-3xl overflow-hidden shadow-xl">
            <img
              src={dish.image}
              alt={dish.name}
              className="w-full h-64 object-cover"
            />
          </div>
          <button className="absolute bottom-4 right-4 w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-lg">
            <Heart className="w-6 h-6 text-gray-700" />
          </button>
        </div>

        {/* Dish Info */}
        <div className="bg-white rounded-2xl p-4 mb-4 shadow-sm">
          <h1 className="text-gray-900 text-2xl mb-1">{dish.name}</h1>
          <p className="text-gray-600 mb-3">{dish.restaurant}</p>
          <p className="text-gray-700 text-sm mb-4">{description}</p>
          
          <div className="flex items-center justify-between">
            <span className="text-red-500 text-2xl">{dish.price}</span>
            <Button className="bg-orange-500 hover:bg-orange-600 text-white rounded-full px-6 h-12" onClick={onAddToCart}>
              <ShoppingCart className="w-5 h-5 mr-2" />
              Añadir
            </Button>
          </div>
        </div>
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