import { Search, Bell, ChevronLeft, Home, Droplets, ShoppingCart, User, MapPin, Clock, CreditCard, Mic } from 'lucide-react';
import { Input } from './ui/input';
import { Button } from './ui/button';
import { RadioGroup, RadioGroupItem } from './ui/radio-group';
import { Label } from './ui/label';
import { useState } from 'react';

interface CheckoutScreenProps {
  onNavigateBack: () => void;
  onConfirmOrder: (deliveryFee: number, tip: number, deliveryTime: string) => void;
  subtotal: number;
}

export function CheckoutScreen({ onNavigateBack, onConfirmOrder, subtotal }: CheckoutScreenProps) {
  const [deliveryTime, setDeliveryTime] = useState<string>('standard');
  const [paymentMethod, setPaymentMethod] = useState<string>('visa');
  const [tip, setTip] = useState<number>(0);

  const deliveryOptions = [
    { id: 'express', label: 'Express (15-25 min)', sublabel: 'Entrega prioritaria', price: 3500, priceLabel: '+$3.500' },
    { id: 'standard', label: 'Estándar (40-50 min)', sublabel: 'Entrega habitual', price: 0, priceLabel: 'GRATIS' }
  ];

  const paymentOptions = [
    { id: 'visa', label: 'VISA', sublabel: '****2558' },
    { id: 'cash', label: 'Efectivo', sublabel: 'Efectivo' },
    { id: 'coupon', label: 'Cupón', sublabel: 'Cupón' }
  ];

  const tipOptions = [0, 2500, 3000, 5000];

  const deliveryFee = deliveryOptions.find(opt => opt.id === deliveryTime)?.price || 0;
  const total = subtotal + deliveryFee + tip;

  const handleConfirmOrder = () => {
    onConfirmOrder(deliveryFee, tip, deliveryTime);
  };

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
              <div className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 rounded-full flex items-center justify-center">
                <span className="text-white text-xs">1</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 overflow-y-auto px-4 pb-32">
        {/* Title */}
        <h1 className="text-gray-900 text-2xl mt-6 mb-4">Completa tu pedido</h1>

        {/* Delivery Address */}
        <div className="mb-6">
          <div className="flex items-start gap-3 mb-2">
            <MapPin className="w-5 h-5 text-orange-500 mt-1 flex-shrink-0" />
            <div>
              <h2 className="text-gray-900">Dirección de entrega</h2>
              <p className="text-gray-600 text-sm">Calle Principal 123, Apt 48</p>
              <p className="text-gray-500 text-sm">Edificio Central, Zona norte</p>
            </div>
          </div>
        </div>

        {/* Delivery Time */}
        <div className="mb-6">
          <div className="flex items-center gap-3 mb-3">
            <Clock className="w-5 h-5 text-orange-500" />
            <h2 className="text-gray-900">Tiempo de entrega</h2>
          </div>
          
          <RadioGroup value={deliveryTime} onValueChange={setDeliveryTime}>
            <div className="space-y-3">
              {deliveryOptions.map((option) => (
                <div 
                  key={option.id} 
                  className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 flex items-center gap-3"
                >
                  <RadioGroupItem 
                    value={option.id} 
                    id={option.id}
                    className="border-gray-300"
                  />
                  <Label 
                    htmlFor={option.id}
                    className="flex-1 cursor-pointer"
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-gray-900">{option.label}</p>
                        <p className="text-gray-400 text-sm">{option.sublabel}</p>
                      </div>
                      <span className={`${option.price === 0 ? 'text-green-500' : 'text-orange-500'}`}>
                        {option.priceLabel}
                      </span>
                    </div>
                  </Label>
                </div>
              ))}
            </div>
          </RadioGroup>
        </div>

        {/* Payment Method */}
        <div className="mb-6">
          <div className="flex items-center gap-3 mb-3">
            <CreditCard className="w-5 h-5 text-orange-500" />
            <h2 className="text-gray-900">Medio de pago</h2>
          </div>
          
          <RadioGroup value={paymentMethod} onValueChange={setPaymentMethod}>
            <div className="space-y-3">
              {paymentOptions.map((option) => (
                <div 
                  key={option.id} 
                  className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 flex items-center gap-3"
                >
                  <RadioGroupItem 
                    value={option.id} 
                    id={`payment-${option.id}`}
                    className="border-gray-300"
                  />
                  <Label 
                    htmlFor={`payment-${option.id}`}
                    className="flex-1 cursor-pointer"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        {option.id === 'visa' && (
                          <span className="text-blue-700 text-xl">VISA</span>
                        )}
                        {option.id === 'cash' && (
                          <div className="w-8 h-8 bg-gray-100 rounded flex items-center justify-center">
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className="text-gray-700">
                              <path d="M12 2C6.48 2 2 6.48 2 12C2 17.52 6.48 22 12 22C17.52 22 22 17.52 22 12C22 6.48 17.52 2 12 2ZM13.41 18.09V19.5C13.41 19.78 13.19 20 12.91 20H11.09C10.81 20 10.59 19.78 10.59 19.5V18.07C9.6 17.89 8.77 17.42 8.32 16.47C8.21 16.25 8.34 15.98 8.58 15.9L9.93 15.37C10.12 15.3 10.33 15.39 10.43 15.56C10.67 15.94 11.07 16.24 11.94 16.24C12.79 16.24 13.24 15.86 13.24 15.38C13.24 14.82 12.79 14.5 11.55 14.17C9.94 13.74 8.67 13.03 8.67 11.36C8.67 9.93 9.77 9.06 10.59 8.81V7.5C10.59 7.22 10.81 7 11.09 7H12.91C13.19 7 13.41 7.22 13.41 7.5V8.83C14.17 9.03 14.77 9.4 15.18 10.09C15.28 10.28 15.17 10.52 14.96 10.61L13.65 11.21C13.47 11.29 13.26 11.23 13.15 11.07C12.93 10.75 12.59 10.53 11.94 10.53C11.18 10.53 10.91 10.92 10.91 11.3C10.91 11.77 11.31 12.05 12.5 12.39C14.09 12.83 15.48 13.45 15.48 15.21C15.48 16.53 14.56 17.58 13.41 18.09Z" fill="currentColor"/>
                            </svg>
                          </div>
                        )}
                        {option.id === 'coupon' && (
                          <div className="w-8 h-8 bg-gray-100 rounded flex items-center justify-center">
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className="text-gray-700">
                              <path d="M21.41 11.58L12.41 2.58C12.05 2.22 11.55 2 11 2H4C2.9 2 2 2.9 2 4V11C2 11.55 2.22 12.05 2.59 12.42L11.59 21.42C11.95 21.78 12.45 22 13 22C13.55 22 14.05 21.78 14.41 21.41L21.41 14.41C21.78 14.05 22 13.55 22 13C22 12.45 21.77 11.94 21.41 11.58ZM5.5 7C4.67 7 4 6.33 4 5.5C4 4.67 4.67 4 5.5 4C6.33 4 7 4.67 7 5.5C7 6.33 6.33 7 5.5 7Z" fill="currentColor"/>
                            </svg>
                          </div>
                        )}
                      </div>
                      <span className="text-gray-500 text-sm">{option.sublabel}</span>
                    </div>
                  </Label>
                </div>
              ))}
            </div>
          </RadioGroup>
        </div>

        {/* Tip */}
        <div className="mb-6">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-5 h-5 flex items-center justify-center">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" className="text-orange-500">
                <path d="M16 11C17.66 11 18.99 9.66 18.99 8C18.99 6.34 17.66 5 16 5C14.34 5 13 6.34 13 8C13 9.66 14.34 11 16 11ZM8 11C9.66 11 10.99 9.66 10.99 8C10.99 6.34 9.66 5 8 5C6.34 5 5 6.34 5 8C5 9.66 6.34 11 8 11ZM8 13C5.67 13 1 14.17 1 16.5V19H15V16.5C15 14.17 10.33 13 8 13ZM16 13C15.71 13 15.38 13.02 15.03 13.05C16.19 13.89 17 15.02 17 16.5V19H23V16.5C23 14.17 18.33 13 16 13Z" fill="currentColor"/>
              </svg>
            </div>
            <h2 className="text-gray-900">Propina para el repartidor</h2>
          </div>
          
          <div className="bg-yellow-100 rounded-2xl p-4 mb-4">
            <p className="text-gray-700 text-sm text-center">
              ¡Tu propina motiva a nuestros repartidores a seguir brindando un servicio excelente!
            </p>
          </div>
          
          <div className="flex gap-3">
            {tipOptions.map((amount) => (
              <button
                key={amount}
                onClick={() => setTip(amount)}
                className={`flex-1 py-3 rounded-full border-2 transition-colors ${
                  tip === amount 
                    ? 'border-orange-500 bg-orange-50 text-orange-500' 
                    : 'border-gray-300 bg-white text-gray-700'
                }`}
              >
                ${amount === 0 ? '0' : amount.toLocaleString('es-CO')}
              </button>
            ))}
          </div>
        </div>

        {/* Confirm Button */}
        <div className="mb-6">
          <Button className="w-full bg-orange-500 hover:bg-orange-600 text-white rounded-full h-14 text-lg" onClick={handleConfirmOrder}>
            ✓ Confirmar pedido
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