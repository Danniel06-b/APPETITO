import { useState, useEffect } from 'react';
import { LoginScreen } from './components/LoginScreen';
import { RegisterScreen } from './components/RegisterScreen';
import { HomeScreen } from './components/HomeScreen';
import { OrderScreen } from './components/OrderScreen';
import { ReserveScreen } from './components/ReserveScreen';
import { RestaurantInfoScreen } from './components/RestaurantInfoScreen';
import { ReservationFormScreen } from './components/ReservationFormScreen';
import { ReservationConfirmationScreen } from './components/ReservationConfirmationScreen';
import { DishDetailScreen } from './components/DishDetailScreen';
import { CartScreen } from './components/CartScreen';
import { CheckoutScreen } from './components/CheckoutScreen';
import { OrderConfirmationScreen } from './components/OrderConfirmationScreen';
import { OffersScreen } from './components/OffersScreen';
import { ProfileScreen } from './components/ProfileScreen';
import { onAuthChange, logoutUser } from './lib/firebase';
import { Toaster } from './components/ui/sonner';

type DishData = {
  id: number;
  name: string;
  price: string;
  restaurant: string;
  image: string;
  description?: string;
};

type CartItem = {
  id: number;
  name: string;
  price: string;
  restaurant: string;
  image: string;
  quantity: number;
  customization?: string;
};

type RestaurantData = {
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
};

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<'login' | 'register' | 'home' | 'offers' | 'order' | 'reserve' | 'restaurantInfo' | 'reservationForm' | 'reservationConfirmation' | 'dishDetail' | 'cart' | 'checkout' | 'confirmation' | 'profile'>('login');
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedDish, setSelectedDish] = useState<DishData | null>(null);
  const [selectedRestaurant, setSelectedRestaurant] = useState<RestaurantData | null>(null);
  const [cartSubtotal, setCartSubtotal] = useState<number>(0);
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [orderDetails, setOrderDetails] = useState<{
    deliveryFee: number;
    tip: number;
    deliveryTime: string;
  }>({ deliveryFee: 0, tip: 0, deliveryTime: 'standard' });
  const [reservationData, setReservationData] = useState<{
    date: string;
    time: string;
    people: string;
    name: string;
    email: string;
    phone: string;
  } | null>(null);
  const [reservationNumber, setReservationNumber] = useState<string>('');

  useEffect(() => {
    // Escuchar cambios en el estado de autenticación
    const unsubscribe = onAuthChange((user) => {
      setIsAuthenticated(!!user);
      if (user) {
        setCurrentScreen('home');
      } else {
        setCurrentScreen('login');
      }
      setIsLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const handleLogout = async () => {
    await logoutUser();
    setCurrentScreen('login');
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-yellow-400 to-orange-500 flex items-center justify-center">
        <div className="text-white text-xl">Cargando...</div>
      </div>
    );
  }

  if (currentScreen === 'home' && isAuthenticated) {
    return (
      <>
        <HomeScreen 
          onNavigateBack={handleLogout}
          onNavigateToOrder={() => setCurrentScreen('order')}
          onNavigateToReserve={() => setCurrentScreen('reserve')}
          onNavigateToOffers={() => setCurrentScreen('offers')}
          onNavigateToProfile={() => setCurrentScreen('profile')}
        />
        <Toaster position="top-center" richColors />
      </>
    );
  }

  if (currentScreen === 'order' && isAuthenticated) {
    return (
      <>
        <OrderScreen 
          onNavigateBack={() => setCurrentScreen('home')}
          onSelectDish={(dish) => {
            setSelectedDish(dish);
            setCurrentScreen('dishDetail');
          }}
          onNavigateToOffers={() => setCurrentScreen('offers')}
          onNavigateToProfile={() => setCurrentScreen('profile')}
        />
        <Toaster position="top-center" richColors />
      </>
    );
  }

  if (currentScreen === 'reserve' && isAuthenticated) {
    return (
      <>
        <ReserveScreen 
          onNavigateBack={() => setCurrentScreen('home')} 
          onSelectRestaurant={(restaurant) => {
            setSelectedRestaurant(restaurant);
            setCurrentScreen('restaurantInfo');
          }}
          onNavigateToOffers={() => setCurrentScreen('offers')}
          onNavigateToProfile={() => setCurrentScreen('profile')}
        />
        <Toaster position="top-center" richColors />
      </>
    );
  }

  if (currentScreen === 'restaurantInfo' && isAuthenticated && selectedRestaurant) {
    return (
      <>
        <RestaurantInfoScreen 
          onNavigateBack={() => setCurrentScreen('reserve')} 
          onNavigateToReservation={() => setCurrentScreen('reservationForm')}
          restaurant={selectedRestaurant}
        />
        <Toaster position="top-center" richColors />
      </>
    );
  }

  if (currentScreen === 'reservationForm' && isAuthenticated && selectedRestaurant) {
    return (
      <>
        <ReservationFormScreen 
          onNavigateBack={() => setCurrentScreen('restaurantInfo')} 
          onNavigateHome={() => setCurrentScreen('home')}
          onNavigateToConfirmation={(data) => {
            setReservationData(data);
            // Generar número de reserva aleatorio
            const randomNum = 'R' + Math.floor(1000 + Math.random() * 9000);
            setReservationNumber(randomNum);
            setCurrentScreen('reservationConfirmation');
          }}
          restaurant={selectedRestaurant}
        />
        <Toaster position="top-center" richColors />
      </>
    );
  }

  if (currentScreen === 'reservationConfirmation' && isAuthenticated && selectedRestaurant && reservationData) {
    return (
      <>
        <ReservationConfirmationScreen 
          onNavigateBack={() => setCurrentScreen('reservationForm')} 
          onNavigateHome={() => setCurrentScreen('home')}
          restaurant={selectedRestaurant}
          reservation={reservationData}
          reservationNumber={reservationNumber}
        />
        <Toaster position="top-center" richColors />
      </>
    );
  }

  if (currentScreen === 'dishDetail' && isAuthenticated && selectedDish) {
    return (
      <>
        <DishDetailScreen 
          onNavigateBack={() => setCurrentScreen('order')}
          onAddToCart={(customization) => {
            setCurrentScreen('cart');
          }}
          dish={selectedDish}
        />
        <Toaster position="top-center" richColors />
      </>
    );
  }

  if (currentScreen === 'cart' && isAuthenticated && selectedDish) {
    return (
      <>
        <CartScreen 
          onNavigateBack={() => setCurrentScreen('dishDetail')}
          onNavigateToCheckout={(subtotal, items) => {
            setCartSubtotal(subtotal);
            setCartItems(items);
            setCurrentScreen('checkout');
          }}
          initialItem={selectedDish}
        />
        <Toaster position="top-center" richColors />
      </>
    );
  }

  if (currentScreen === 'checkout' && isAuthenticated) {
    return (
      <>
        <CheckoutScreen 
          onNavigateBack={() => setCurrentScreen('cart')}
          onConfirmOrder={(deliveryFee, tip, deliveryTime) => {
            setOrderDetails({ deliveryFee, tip, deliveryTime });
            setCurrentScreen('confirmation');
          }}
          subtotal={cartSubtotal}
        />
        <Toaster position="top-center" richColors />
      </>
    );
  }

  if (currentScreen === 'confirmation' && isAuthenticated) {
    return (
      <>
        <OrderConfirmationScreen 
          onNavigateToHome={() => setCurrentScreen('home')}
          items={cartItems}
          subtotal={cartSubtotal}
          deliveryFee={orderDetails.deliveryFee}
          tip={orderDetails.tip}
          deliveryTime={orderDetails.deliveryTime}
        />
        <Toaster position="top-center" richColors />
      </>
    );
  }

  if (currentScreen === 'offers' && isAuthenticated) {
    return (
      <>
        <OffersScreen 
          onNavigateBack={() => setCurrentScreen('home')}
          onNavigateHome={() => setCurrentScreen('home')}
        />
        <Toaster position="top-center" richColors />
      </>
    );
  }

  if (currentScreen === 'profile' && isAuthenticated) {
    return (
      <>
        <ProfileScreen 
          onNavigateBack={() => setCurrentScreen('home')}
          onNavigateHome={() => setCurrentScreen('home')}
          onNavigateOffers={() => setCurrentScreen('offers')}
        />
        <Toaster position="top-center" richColors />
      </>
    );
  }

  return (
    <>
      <div className="min-h-screen bg-gradient-to-b from-yellow-400 to-orange-500 flex items-center justify-center p-4">
        {currentScreen === 'login' ? (
          <LoginScreen 
            onNavigateToRegister={() => setCurrentScreen('register')}
            onLoginSuccess={() => setCurrentScreen('home')}
          />
        ) : (
          <RegisterScreen onNavigateToLogin={() => setCurrentScreen('login')} />
        )}
      </div>
      <Toaster position="top-center" richColors />
    </>
  );
}