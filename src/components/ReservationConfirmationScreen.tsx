import { Search, Bell, ChevronLeft, Home, Droplets, ShoppingCart, User, Calendar as CalendarIcon, Clock, Users, MapPin, Check } from 'lucide-react';
import { Input } from './ui/input';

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

interface ReservationData {
  date: string;
  time: string;
  people: string;
  name: string;
  email: string;
  phone: string;
}

interface ReservationConfirmationScreenProps {
  onNavigateBack: () => void;
  onNavigateHome: () => void;
  restaurant: RestaurantData;
  reservation: ReservationData;
  reservationNumber: string;
}

export function ReservationConfirmationScreen({ 
  onNavigateBack, 
  onNavigateHome, 
  restaurant, 
  reservation,
  reservationNumber 
}: ReservationConfirmationScreenProps) {
  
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
                className="pl-10 bg-white border-0 rounded-full h-12 shadow-sm"
              />
            </div>
            
            <div className="relative flex-shrink-0">
              <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-sm">
                <Bell className="w-6 h-6 text-gray-700" />
              </div>
              <div className="absolute top-1 right-1 w-3 h-3 bg-red-500 rounded-full border-2 border-white"></div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 overflow-y-auto px-6 pb-32">
        {/* Success Card */}
        <div className="mt-6 bg-green-500 rounded-3xl p-8 text-center shadow-lg">
          <div className="flex justify-center mb-4">
            <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center">
              <Check className="w-10 h-10 text-green-500 stroke-[3]" />
            </div>
          </div>
          <h2 className="text-white text-2xl mb-2">¡Reserva Confirmada!</h2>
          <p className="text-white/90 text-sm">Tu reserva ha sido confirmada. Hemos enviado los detalles al correo electrónico</p>
        </div>

        {/* Restaurant Name and Reservation Number */}
        <div className="mt-6">
          <h1 className="text-gray-800 text-2xl">{restaurant.name}</h1>
          <p className="text-gray-400 mt-1">Número de reserva: <span className="text-gray-600">{reservationNumber}</span></p>
        </div>

        {/* Reservation Details */}
        <div className="mt-6 space-y-4">
          {/* Date */}
          <div className="flex items-start gap-4 pb-4 border-b border-gray-100">
            <div className="w-12 h-12 flex items-center justify-center flex-shrink-0">
              <CalendarIcon className="w-7 h-7 text-gray-700" />
            </div>
            <div className="flex-1">
              <h3 className="text-gray-800">Fecha</h3>
              <p className="text-gray-400 mt-1">{reservation.date}</p>
            </div>
          </div>

          {/* Time */}
          <div className="flex items-start gap-4 pb-4 border-b border-gray-100">
            <div className="w-12 h-12 flex items-center justify-center flex-shrink-0">
              <Clock className="w-7 h-7 text-gray-700" />
            </div>
            <div className="flex-1">
              <h3 className="text-gray-800">Hora</h3>
              <p className="text-gray-400 mt-1">{reservation.time}</p>
            </div>
          </div>

          {/* People */}
          <div className="flex items-start gap-4 pb-4 border-b border-gray-100">
            <div className="w-12 h-12 flex items-center justify-center flex-shrink-0">
              <Users className="w-7 h-7 text-gray-700" />
            </div>
            <div className="flex-1">
              <h3 className="text-gray-800">Personas</h3>
              <p className="text-gray-400 mt-1">{reservation.people} {parseInt(reservation.people) === 1 ? 'Persona' : 'Personas'}</p>
            </div>
          </div>

          {/* Location */}
          <div className="flex items-start gap-4 pb-4">
            <div className="w-12 h-12 flex items-center justify-center flex-shrink-0">
              <MapPin className="w-7 h-7 text-gray-700" />
            </div>
            <div className="flex-1">
              <h3 className="text-gray-800">Ubicación</h3>
              <p className="text-gray-400 mt-1">{restaurant.location}</p>
            </div>
          </div>
        </div>

        {/* Important Notice */}
        <div className="mt-8 mb-6">
          <p className="text-gray-500 text-sm leading-relaxed">
            Por favor, llega 10 minutos antes de tu reserva. Si necesitas cancelar o modificar tu reserva, hazlo con al menos 2 con horas de anticipación.
          </p>
        </div>
      </div>

      {/* Bottom Navigation */}
      <div className="flex-shrink-0 bg-gradient-to-r from-yellow-400 to-orange-500 px-4 py-4 fixed bottom-0 left-0 right-0">
        <div className="flex justify-around items-center max-w-md mx-auto">
          <button className="flex flex-col items-center" onClick={onNavigateHome}>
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
