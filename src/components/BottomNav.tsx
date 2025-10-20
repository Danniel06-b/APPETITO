import { Home, Flame, ShoppingCart, User } from 'lucide-react';

interface BottomNavProps {
  currentScreen: 'home' | 'offers' | 'cart' | 'profile';
  onNavigateHome: () => void;
  onNavigateOffers: () => void;
  onNavigateCart?: () => void;
  onNavigateProfile?: () => void;
}

export function BottomNav({ 
  currentScreen, 
  onNavigateHome, 
  onNavigateOffers,
  onNavigateCart,
  onNavigateProfile
}: BottomNavProps) {
  return (
    <div className="flex-shrink-0 bg-gradient-to-r from-yellow-400 to-orange-500 px-4 py-4">
      <div className="flex justify-around items-center">
        <button 
          onClick={onNavigateHome}
          className="flex flex-col items-center"
        >
          <div className={`w-8 h-8 ${currentScreen === 'home' ? 'bg-black' : 'bg-transparent'} rounded-full flex items-center justify-center mb-1`}>
            <Home className="w-5 h-5 text-white" />
          </div>
        </button>
        
        <button 
          onClick={onNavigateOffers}
          className="flex flex-col items-center"
        >
          <div className={`w-8 h-8 ${currentScreen === 'offers' ? 'bg-black' : 'bg-transparent'} rounded-full flex items-center justify-center mb-1`}>
            <Flame className="w-5 h-5 text-white" />
          </div>
        </button>
        
        <button 
          onClick={onNavigateCart}
          className="flex flex-col items-center"
        >
          <div className={`w-8 h-8 ${currentScreen === 'cart' ? 'bg-black' : 'bg-transparent'} rounded-full flex items-center justify-center mb-1`}>
            <ShoppingCart className="w-5 h-5 text-white" />
          </div>
        </button>
        
        <button 
          onClick={onNavigateProfile}
          className="flex flex-col items-center"
        >
          <div className={`w-8 h-8 ${currentScreen === 'profile' ? 'bg-black' : 'bg-transparent'} rounded-full flex items-center justify-center mb-1`}>
            <User className="w-5 h-5 text-white" />
          </div>
        </button>
      </div>
    </div>
  );
}
