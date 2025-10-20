import { Search, Bell, ChevronLeft, Utensils, UtensilsCrossed, Home, Droplets, ShoppingCart, User } from 'lucide-react';
import { Input } from './ui/input';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { BottomNav } from './BottomNav';
import pedirCard from 'figma:asset/fabbdf3d9162fdf3bf4b1383241bdf783f60811c.png';
import reservarCard from 'figma:asset/e095877410682eff81b0605580d781d9db9e453a.png';
import appetitoHeader from 'figma:asset/54a561cac1db0f1db1873db44478c5791d2a3919.png';

interface HomeScreenProps {
  onNavigateBack: () => void;
  onNavigateToOrder: () => void;
  onNavigateToReserve: () => void;
  onNavigateToOffers?: () => void;
  onNavigateToProfile?: () => void;
}

export function HomeScreen({ onNavigateBack, onNavigateToOrder, onNavigateToReserve, onNavigateToOffers, onNavigateToProfile }: HomeScreenProps) {
  const popularItems = [
    {
      id: 1,
      name: 'Hamburguesa',
      price: '$ 29.000',
      restaurant: 'Juangos',
      image: 'https://images.unsplash.com/photo-1678110707289-ab14382a1625?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoYW1idXJnZXIlMjBidXJnZXIlMjBmb29kfGVufDF8fHx8MTc1OTUzMTY2N3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'
    },
    {
      id: 2,
      name: 'Salchipapa Moster',
      price: '$ 45.000',
      restaurant: 'El Calvo',
      image: 'https://images.unsplash.com/photo-1611699363824-1d5240d678c0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxuYWNob3MlMjBjaGVlc2UlMjBtZXhpY2FuJTIwZm9vZHxlbnwxfHx8fDE3NTk1MzE2NzB8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'
    },
    {
      id: 3,
      name: 'Perro al revés',
      price: '$ 18.000',
      restaurant: 'Donde Arlex',
      image: 'https://images.unsplash.com/photo-1726699658779-7d4874855177?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxob3QlMjBkb2clMjBzYXVzYWdlJTIwZm9vZHxlbnwxfHx8fDE3NTk1MzE2NzN8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'
    }
  ];

  return (
    <div className="h-screen flex flex-col bg-gray-50 overflow-hidden">
      {/* Header */}
      <div className="bg-gradient-to-r from-yellow-400 to-orange-500 flex-shrink-0">
        {/* Logo Header Image */}
        <div className="w-full">
          <img 
            src={appetitoHeader} 
            alt="Appetito" 
            className="w-full h-auto object-contain"
          />
        </div>

        <div className="px-4 pb-6">
          <h1 className="text-white text-xl mb-4 text-center">¿De qué estas antojado hoy?</h1>
        
          <div className="flex items-center gap-3">
          <button 
            onClick={onNavigateBack}
            className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-sm flex-shrink-0"
          >
            <ChevronLeft className="w-6 h-6 text-gray-700" />
          </button>
          
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <Input
              placeholder="Buscar comida"
              className="pl-10 pr-12 bg-white border-0 rounded-full h-12 shadow-sm"
            />
            <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" className="text-gray-400">
                <path d="M12 1L15.09 8.26L22 9L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9L8.91 8.26L12 1Z" fill="currentColor"/>
              </svg>
            </div>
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
      <div className="flex-1 overflow-y-auto px-4 mt-6 pb-24">
        {/* Action Cards */}
        <div className="space-y-4 mb-8">
          {/* Pedir Card */}
          <button 
            onClick={onNavigateToOrder}
            className="relative rounded-3xl overflow-hidden shadow-lg h-40 w-full"
          >
            <img
              src={pedirCard}
              alt="Pedir comida"
              className="w-full h-full object-cover"
            />
          </button>
          
          {/* Reservar Card */}
          <button 
            onClick={onNavigateToReserve}
            className="relative rounded-3xl overflow-hidden shadow-lg h-40 w-full"
          >
            <img
              src={reservarCard}
              alt="Reservar mesa"
              className="w-full h-full object-cover"
            />
          </button>
        </div>

        {/* Popular Section */}
        <div>
          <div className="flex items-center gap-2 mb-4">
            <h2 className="text-gray-800 text-lg">Populares en tu área</h2>
            <div className="text-orange-500">🔥</div>
          </div>
          
          <div className="grid grid-cols-3 gap-3">
            {popularItems.map((item) => (
              <div key={item.id} className="bg-white rounded-lg overflow-hidden shadow-sm">
                <div className="aspect-square relative">
                  <ImageWithFallback
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-2">
                  <h4 className="text-gray-800 text-sm truncate mb-1">{item.name}</h4>
                  <p className="text-red-500 text-sm mb-1">{item.price}</p>
                  <p className="text-gray-500 text-xs">{item.restaurant}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Navigation */}
      <BottomNav 
        currentScreen="home" 
        onNavigateHome={() => {}}
        onNavigateOffers={onNavigateToOffers || (() => {})}
        onNavigateProfile={onNavigateToProfile || (() => {})}
      />
    </div>
  );
}