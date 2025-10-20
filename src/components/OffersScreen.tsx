import { Search, Bell, ChevronLeft, Clock, Star, Ticket } from 'lucide-react';
import { Input } from './ui/input';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { BottomNav } from './BottomNav';
import { toast } from 'sonner';

interface OffersScreenProps {
  onNavigateBack: () => void;
  onNavigateHome: () => void;
  onNavigateToProfile?: () => void;
}

export function OffersScreen({ onNavigateBack, onNavigateHome, onNavigateToProfile }: OffersScreenProps) {
  const featuredOffers = [
    {
      id: 1,
      name: 'Hamburguesas 2x1',
      description: 'Compra 2 por el precio de 1',
      discount: '50% OFF',
      image: 'https://images.unsplash.com/photo-1607474980662-599ebd12f6ff?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXJnZXIlMjBoYW1idXJnZXJ8ZW58MXx8fHwxNzYwNzI1NTAwfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'
    },
    {
      id: 2,
      name: 'Alitas BBQ',
      description: 'Alitas + refresco gratis',
      discount: '50% OFF',
      image: 'https://images.unsplash.com/photo-1648141643305-efb7d2542602?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiYnElMjB3aW5ncyUyMGNoaWNrZW58ZW58MXx8fHwxNzYwODI3NTU3fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'
    }
  ];

  const restaurantOffers = [
    {
      id: 1,
      name: 'Pizza Lab',
      discount: '-30% en Pizzas',
      minimumOrder: 'Pedido mínimo: $20.000',
      deliveryTime: '15-20 min',
      rating: 4.5,
      image: 'https://images.unsplash.com/photo-1651978595428-ce1c3b3cc493?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwaXp6YSUyMHJlc3RhdXJhbnQlMjBpbnRlcmlvcnxlbnwxfHx8fDE3NjA4Mjc1NTd8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'
    },
    {
      id: 2,
      name: 'Burguer Bros',
      discount: '-40% OFF',
      minimumOrder: 'Pedido mínimo: $15.000',
      deliveryTime: '20-25 min',
      rating: 4.8,
      image: 'https://images.unsplash.com/photo-1644447381290-85358ae625cb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXJnZXIlMjByZXN0YXVyYW50fGVufDF8fHx8MTc2MDc5NDA3N3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'
    },
    {
      id: 3,
      name: 'Taco Loco',
      discount: '-25% OFF',
      minimumOrder: 'Pedido mínimo: $19.000',
      deliveryTime: '15-25 min',
      rating: 4.2,
      image: 'https://images.unsplash.com/photo-1683062332605-4e1209d75346?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0YWNvJTIwcmVzdGF1cmFudHxlbnwxfHx8fDE3NjA4Mjc1NTh8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'
    },
    {
      id: 4,
      name: 'Sub & Go',
      discount: '-50% en 4/5.000',
      minimumOrder: 'Sin mínimo',
      deliveryTime: '15-25 min',
      rating: 4.4,
      image: 'https://images.unsplash.com/photo-1705131186384-892e65a00ba7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdWJtYXJpbmUlMjBzYW5kd2ljaHxlbnwxfHx8fDE3NjA4Mjc1NTh8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'
    }
  ];

  const coupons = [
    { id: 1, title: '20% OFF', description: 'En tu primera orden', code: 'APPETITO20' },
    { id: 2, title: 'Envío gratis', description: 'Pedidos mayores a $30.000', code: 'FREEDELIVERY' },
    { id: 3, title: '$10.000 OFF', description: 'En compras sobre $50.000', code: 'MEGA10' }
  ];

  const handleCopyCoupon = (code: string) => {
    navigator.clipboard.writeText(code);
    toast.success(`Código ${code} copiado al portapapeles`);
  };

  return (
    <div className="h-screen flex flex-col bg-gray-50 overflow-hidden">
      {/* Header */}
      <div className="bg-gradient-to-r from-yellow-400 to-orange-500 flex-shrink-0">
        <div className="px-4 pt-12 pb-6">
          <div className="flex items-center gap-3 mb-4">
            <button 
              onClick={onNavigateBack}
              className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-sm flex-shrink-0"
            >
              <ChevronLeft className="w-6 h-6 text-gray-700" />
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
              <div className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 rounded-full flex items-center justify-center">
                <span className="text-white text-xs">1</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 overflow-y-auto px-4 mt-6 pb-24">
        {/* Featured Offers */}
        <div className="mb-8">
          <h2 className="text-gray-800 mb-4">Ofertas destacadas</h2>
          <div className="grid grid-cols-2 gap-3">
            {featuredOffers.map((offer) => (
              <div key={offer.id} className="relative bg-gradient-to-br from-orange-500 to-red-500 rounded-2xl overflow-hidden shadow-lg">
                <div className="absolute top-2 left-2 z-10">
                  <div className="bg-red-600 text-white px-3 py-1 rounded-full text-xs">
                    {offer.discount}
                  </div>
                </div>
                <div className="relative h-28 overflow-hidden">
                  <ImageWithFallback
                    src={offer.image}
                    alt={offer.name}
                    className="w-full h-full object-cover opacity-90"
                  />
                </div>
                <div className="p-3">
                  <h3 className="text-white mb-1">{offer.name}</h3>
                  <p className="text-white text-xs opacity-90">{offer.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Restaurants with Offers */}
        <div className="mb-8">
          <h2 className="text-gray-800 mb-4">Restaurantes con ofertas</h2>
          <div className="space-y-3">
            {restaurantOffers.map((restaurant) => (
              <button key={restaurant.id} className="w-full bg-white rounded-2xl shadow-sm p-3 flex items-center gap-3">
                <div className="w-24 h-24 rounded-xl overflow-hidden flex-shrink-0">
                  <ImageWithFallback
                    src={restaurant.image}
                    alt={restaurant.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex-1 text-left">
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="text-gray-800">{restaurant.name}</h3>
                    <div className="flex items-center gap-1">
                      <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                      <span className="text-sm text-gray-700">{restaurant.rating}</span>
                    </div>
                  </div>
                  <div className="mb-2">
                    <span className="inline-block bg-red-500 text-white px-2 py-1 rounded-md text-xs">
                      {restaurant.discount}
                    </span>
                  </div>
                  <p className="text-gray-500 text-xs mb-1">{restaurant.minimumOrder}</p>
                  <div className="flex items-center gap-1 text-gray-500">
                    <Clock className="w-3 h-3" />
                    <span className="text-xs">{restaurant.deliveryTime}</span>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Coupons for You */}
        <div className="mb-8">
          <h2 className="text-gray-800 mb-4">Cupones para ti</h2>
          <div className="space-y-3">
            {coupons.map((coupon) => (
              <div key={coupon.id} className="bg-gradient-to-r from-orange-400 to-yellow-400 rounded-2xl shadow-lg p-4 flex items-center gap-4">
                <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center flex-shrink-0">
                  <Ticket className="w-6 h-6 text-orange-500" />
                </div>
                <div className="flex-1">
                  <h3 className="text-white mb-1">{coupon.title}</h3>
                  <p className="text-white text-xs opacity-90 mb-1">{coupon.description}</p>
                  <p className="text-white text-xs">Código: <span className="font-mono">{coupon.code}</span></p>
                </div>
                <button className="bg-white text-orange-500 px-4 py-2 rounded-full text-sm" onClick={() => handleCopyCoupon(coupon.code)}>
                  Copiar
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Navigation */}
      <BottomNav 
        currentScreen="offers" 
        onNavigateHome={onNavigateHome}
        onNavigateOffers={() => {}}
      />
    </div>
  );
}