import { Search, Bell, ChevronLeft, Home, Droplets, ShoppingCart, User, Phone, MessageCircle, MapPin } from 'lucide-react';
import { Input } from './ui/input';
import { Button } from './ui/button';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { Textarea } from './ui/textarea';

interface OrderItem {
  id: number;
  name: string;
  price: string;
  restaurant: string;
  image: string;
  quantity: number;
  customization?: string;
}

interface OrderConfirmationScreenProps {
  onNavigateToHome: () => void;
  items: OrderItem[];
  subtotal: number;
  deliveryFee: number;
  tip: number;
  deliveryTime: string;
}

export function OrderConfirmationScreen({ 
  onNavigateToHome, 
  items, 
  subtotal, 
  deliveryFee, 
  tip,
  deliveryTime 
}: OrderConfirmationScreenProps) {
  const orderId = `#RFD-${Math.floor(Math.random() * 10000)}`;
  const total = subtotal + deliveryFee + tip;
  
  const estimatedTime = deliveryTime === 'express' ? '25 min' : '50 min';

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
              onClick={onNavigateToHome}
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
        {/* Confirmation Card */}
        <div className="bg-green-500 rounded-2xl p-6 mt-4 text-center">
          <div className="w-16 h-16 bg-white rounded-full mx-auto mb-4 flex items-center justify-center">
            <svg className="w-10 h-10 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h1 className="text-white text-2xl mb-2">¡Pedido Confirmado!</h1>
          <p className="text-white/90">Pedido {orderId} ha sido creado</p>
        </div>

        {/* Order Status */}
        <div className="bg-white rounded-2xl p-4 mt-4 shadow-sm">
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-gray-900 text-lg">Estado del pedido</h2>
            <span className="text-green-500">Preparando</span>
          </div>
          
          {/* Progress Bar */}
          <div className="relative">
            <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
              <div className="h-full bg-gradient-to-r from-yellow-400 to-orange-500 w-1/4 transition-all duration-500"></div>
            </div>
            <div className="flex justify-between mt-2 text-xs text-gray-500">
              <span>Pedido</span>
              <span>Aceptado</span>
              <span>Preparando</span>
              <span>Entregado</span>
            </div>
          </div>

          {/* Estimated Time */}
          <div className="bg-orange-50 rounded-xl p-3 mt-4 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-orange-500 rounded-full flex items-center justify-center">
                <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <div>
                <p className="text-gray-700 text-sm">Tiempo estimado de entrega</p>
                <p className="text-gray-500 text-xs">Tu pedido llegará pronto</p>
              </div>
            </div>
            <span className="text-orange-500 text-xl">{estimatedTime}</span>
          </div>
        </div>

        {/* Map */}
        <div className="bg-white rounded-2xl p-4 mt-4 shadow-sm">
          <div className="relative h-48 bg-gray-200 rounded-xl overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-blue-100 to-green-100 flex items-center justify-center">
              <div className="text-center">
                <MapPin className="w-12 h-12 text-red-500 mx-auto mb-2" />
                <p className="text-gray-700">Calle 123 #45-67</p>
                <p className="text-gray-500 text-sm">Edificio Central, Apto 48</p>
                <div className="mt-3 flex items-center justify-center gap-2">
                  <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                  <span className="text-sm text-gray-600">EL AMPARO CARTALA</span>
                </div>
                <p className="text-orange-500 text-sm mt-1">Preparando pedido</p>
              </div>
            </div>
          </div>
        </div>

        {/* Delivery Person */}
        <div className="bg-white rounded-2xl p-4 mt-4 shadow-sm">
          <h2 className="text-gray-900 text-lg mb-3">Seguimiento de entrega</h2>
          
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full overflow-hidden">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1543499459-d1460946bdc6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkZWxpdmVyeSUyMGRyaXZlciUyMHBvcnRyYWl0fGVufDF8fHx8MTc2MDgxNTU5OHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                  alt="Juan Herrera"
                  className="w-full h-full object-cover"
                />
              </div>
              <div>
                <h3 className="text-gray-900">Juan Herrera</h3>
                <p className="text-gray-500 text-sm">Tu repartidor</p>
              </div>
            </div>
            
            <div className="flex items-center gap-1">
              <svg className="w-5 h-5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
              <span className="text-gray-700">4.8</span>
            </div>
          </div>
          
          <div className="flex gap-3 mt-4">
            <Button className="flex-1 bg-orange-500 hover:bg-orange-600 text-white rounded-full h-11 gap-2">
              <Phone className="w-5 h-5" />
              Llamar
            </Button>
            <Button variant="outline" className="flex-1 border-orange-500 text-orange-500 hover:bg-orange-50 rounded-full h-11 gap-2">
              <MessageCircle className="w-5 h-5" />
              Chat
            </Button>
          </div>
        </div>

        {/* Order Details */}
        <div className="bg-white rounded-2xl p-4 mt-4 shadow-sm">
          <h2 className="text-gray-900 text-lg mb-4">Detalles del pedido</h2>
          
          <div className="space-y-3">
            {items.map((item) => (
              <div key={item.id} className="flex gap-3">
                <div className="w-16 h-16 rounded-xl overflow-hidden flex-shrink-0">
                  <ImageWithFallback
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex-1">
                  <div className="flex items-start justify-between">
                    <div>
                      <h3 className="text-gray-900">{item.name}</h3>
                      {item.customization && (
                        <p className="text-gray-500 text-sm">{item.customization}</p>
                      )}
                    </div>
                    <div className="text-right ml-2">
                      <p className="text-gray-900">${parseFloat(item.price.replace(/[$.]/g, '').replace(',', '.')).toLocaleString('es-CO')}</p>
                      {item.quantity > 1 && (
                        <p className="text-gray-500 text-sm">x{item.quantity}</p>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Totals */}
          <div className="border-t border-gray-200 mt-4 pt-4 space-y-2">
            <div className="flex justify-between text-gray-600">
              <span>Subtotal</span>
              <span>${subtotal.toLocaleString('es-CO')}</span>
            </div>
            <div className="flex justify-between text-gray-600">
              <span>Costo de envío</span>
              <span>${deliveryFee.toLocaleString('es-CO')}</span>
            </div>
            <div className="flex justify-between text-gray-600">
              <span>Propina</span>
              <span>${tip.toLocaleString('es-CO')}</span>
            </div>
            <div className="flex justify-between text-gray-900 text-lg pt-2 border-t border-gray-200">
              <span>Total</span>
              <span className="text-orange-500">${total.toLocaleString('es-CO')}</span>
            </div>
          </div>

          {/* Help Button */}
          <Button variant="outline" className="w-full mt-4 border-orange-500 text-orange-500 hover:bg-orange-50 rounded-full h-11 gap-2">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            Ayuda
          </Button>
        </div>

        {/* Feedback */}
        <div className="bg-yellow-100 rounded-2xl p-4 mt-4">
          <h3 className="text-gray-900 mb-3 text-center">¿Disfrutaste tu experiencia?</h3>
          <Textarea 
            placeholder="Cuéntanos sobre tu experiencia..."
            className="bg-white border-0 rounded-xl resize-none h-20"
          />
        </div>

        {/* New Order Button */}
        <div className="mt-4 mb-4">
          <Button 
            onClick={onNavigateToHome}
            className="w-full bg-orange-500 hover:bg-orange-600 text-white rounded-full h-14 text-lg"
          >
            Realizar nuevo pedido
          </Button>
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