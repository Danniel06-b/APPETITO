import { Search, Bell, ChevronLeft, Home, Droplets, ShoppingCart, User, Trash2, Mic, Plus, Minus } from 'lucide-react';
import { Input } from './ui/input';
import { Button } from './ui/button';
import { useState } from 'react';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface CartItem {
  id: number;
  name: string;
  price: string;
  restaurant: string;
  image: string;
  quantity: number;
  customization?: string;
}

interface CartScreenProps {
  onNavigateBack: () => void;
  onNavigateToCheckout: (subtotal: number, items: CartItem[]) => void;
  initialItem: {
    id: number;
    name: string;
    price: string;
    restaurant: string;
    image: string;
  };
}

export function CartScreen({ onNavigateBack, onNavigateToCheckout, initialItem }: CartScreenProps) {
  const [cartItems, setCartItems] = useState<CartItem[]>([
    {
      ...initialItem,
      quantity: 1
    }
  ]);

  const suggestions = [
    {
      id: 101,
      name: 'Adición Tocineta',
      price: '$ 2.000',
      image: 'https://images.unsplash.com/photo-1608475861875-89c94a8dd8f3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiYWNvbiUyMHN0cmlwc3xlbnwxfHx8fDE3NjA3NDU0NzV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'
    },
    {
      id: 102,
      name: 'Papitas personal',
      price: '$ 2.000',
      image: 'https://images.unsplash.com/photo-1630431341973-02e1b662ec35?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmcmVuY2glMjBmcmllc3xlbnwxfHx8fDE3NjA4MjA2Njh8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'
    },
    {
      id: 103,
      name: 'Coca personal',
      price: '$ 2.500',
      image: 'https://images.unsplash.com/photo-1648569883125-d01072540b4c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb2NhJTIwY29sYSUyMGJvdHRsZXxlbnwxfHx8fDE3NjA4MjA2Njh8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'
    }
  ];

  const updateQuantity = (id: number, delta: number) => {
    setCartItems(prevItems => 
      prevItems.map(item => {
        if (item.id === id) {
          const newQuantity = Math.max(1, item.quantity + delta);
          return { ...item, quantity: newQuantity };
        }
        return item;
      })
    );
  };

  const removeItem = (id: number) => {
    setCartItems(prevItems => prevItems.filter(item => item.id !== id));
  };

  const addSuggestion = (suggestion: typeof suggestions[0]) => {
    const existingItem = cartItems.find(item => item.id === suggestion.id);
    if (existingItem) {
      updateQuantity(suggestion.id, 1);
    } else {
      setCartItems(prev => [...prev, { ...suggestion, restaurant: 'Adicional', quantity: 1 }]);
    }
  };

  const calculateSubtotal = () => {
    return cartItems.reduce((total, item) => {
      const price = parseFloat(item.price.replace(/[$.]/g, '').replace(',', '.'));
      return total + (price * item.quantity);
    }, 0);
  };

  const subtotal = calculateSubtotal();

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
          <h1 className="text-white text-2xl mb-4">Tú Carrito</h1>
          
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
              <div className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 rounded-full flex items-center justify-center">
                <span className="text-white text-xs">1</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 overflow-y-auto px-4 pb-32">
        {/* Cart Items */}
        <div className="mt-6">
          <h2 className="text-gray-900 text-xl mb-4">Productos ({cartItems.length})</h2>
          
          <div className="space-y-4">
            {cartItems.map((item) => (
              <div key={item.id} className="bg-white rounded-2xl p-4 shadow-md flex gap-4">
                <div className="w-32 h-32 rounded-xl overflow-hidden flex-shrink-0">
                  <ImageWithFallback
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                
                <div className="flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="text-gray-900 text-lg mb-1">{item.name}</h3>
                    <p className="text-gray-500 text-sm mb-2">{item.restaurant}</p>
                    <p className="text-red-500 text-lg">{item.price}</p>
                  </div>
                  
                  <div className="flex items-center gap-3">
                    <button
                      onClick={() => updateQuantity(item.id, -1)}
                      className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center"
                    >
                      <Minus className="w-4 h-4 text-gray-700" />
                    </button>
                    
                    <span className="text-gray-900 min-w-[20px] text-center">{item.quantity}</span>
                    
                    <button
                      onClick={() => updateQuantity(item.id, 1)}
                      className="w-8 h-8 bg-orange-500 rounded-full flex items-center justify-center"
                    >
                      <Plus className="w-4 h-4 text-white" />
                    </button>
                    
                    <button
                      onClick={() => removeItem(item.id)}
                      className="w-8 h-8 bg-orange-500 rounded-full flex items-center justify-center ml-auto"
                    >
                      <Trash2 className="w-4 h-4 text-white" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Suggestions */}
        <div className="mt-6">
          <h2 className="text-gray-900 text-lg mb-4">Va bien con tu pedido</h2>
          
          <div className="grid grid-cols-3 gap-3">
            {suggestions.map((suggestion) => (
              <button
                key={suggestion.id}
                onClick={() => addSuggestion(suggestion)}
                className="relative bg-white rounded-xl overflow-hidden shadow-md"
              >
                <div className="aspect-square">
                  <ImageWithFallback
                    src={suggestion.image}
                    alt={suggestion.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="absolute top-2 right-2 w-7 h-7 bg-orange-500 rounded-full flex items-center justify-center shadow-lg">
                  <Plus className="w-4 h-4 text-white" />
                </div>
                <div className="p-2">
                  <p className="text-gray-800 text-xs mb-1 truncate">{suggestion.name}</p>
                  <p className="text-red-500 text-sm">{suggestion.price}</p>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Subtotal and Payment Button */}
        <div className="mt-6 bg-white rounded-2xl p-4 shadow-md">
          <div className="flex items-center justify-between mb-4">
            <div>
              <p className="text-gray-500 text-sm mb-1">Subtotal</p>
              <p className="text-gray-900 text-2xl">
                ${subtotal.toLocaleString('es-CO')}
              </p>
            </div>
            
            <Button
              className="bg-orange-500 hover:bg-orange-600 text-white rounded-full px-8 h-12 text-lg"
              onClick={() => onNavigateToCheckout(subtotal, cartItems)}
            >
              Ir a pagar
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
            <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center mb-1">
              <ShoppingCart className="w-6 h-6 text-orange-500" />
            </div>
          </button>
          
          <button className="flex flex-col items-center">
            <User className="w-7 h-7 text-white mb-1" />
          </button>
        </div>
      </div>
    </div>
  );
}