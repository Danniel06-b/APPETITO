import { Search, Bell, ChevronLeft, Mic, Edit, Calendar, Clock, Users, MapPin, Star, Heart } from 'lucide-react';
import { Input } from './ui/input';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { BottomNav } from './BottomNav';
import { useState } from 'react';

interface ProfileScreenProps {
  onNavigateBack: () => void;
  onNavigateHome: () => void;
  onNavigateOffers?: () => void;
}

export function ProfileScreen({ onNavigateBack, onNavigateHome, onNavigateOffers }: ProfileScreenProps) {
  const [activeTab, setActiveTab] = useState<'datos' | 'favoritos' | 'reservas'>('datos');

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
          <div className="flex items-center gap-3 mb-4">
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
              <div className="absolute top-0 right-0 w-3 h-3 bg-red-500 rounded-full border-2 border-white"></div>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto pb-24">
        <div className="px-4 pt-6">
          <h1 className="text-gray-900 text-2xl mb-4">Mi perfil</h1>
          
          {/* Tabs */}
          <div className="flex gap-3 mb-6 overflow-x-auto pb-2">
            <button
              onClick={() => setActiveTab('datos')}
              className={`px-6 py-2 rounded-full whitespace-nowrap flex-shrink-0 transition-colors ${
                activeTab === 'datos'
                  ? 'bg-orange-500 text-white'
                  : 'border-2 border-orange-500 text-orange-500 hover:bg-orange-50'
              }`}
            >
              Mis Datos
            </button>
            <button
              onClick={() => setActiveTab('favoritos')}
              className={`px-6 py-2 rounded-full whitespace-nowrap flex-shrink-0 transition-colors ${
                activeTab === 'favoritos'
                  ? 'bg-orange-500 text-white'
                  : 'border-2 border-orange-500 text-orange-500 hover:bg-orange-50'
              }`}
            >
              Mis favoritos
            </button>
            <button
              onClick={() => setActiveTab('reservas')}
              className={`px-6 py-2 rounded-full whitespace-nowrap flex-shrink-0 transition-colors ${
                activeTab === 'reservas'
                  ? 'bg-orange-500 text-white'
                  : 'border-2 border-orange-500 text-orange-500 hover:bg-orange-50'
              }`}
            >
              Mis Reservas
            </button>
          </div>

          {/* Tab Content */}
          {activeTab === 'datos' && <PersonalInfoTab />}
          {activeTab === 'favoritos' && <FavoritesTab />}
          {activeTab === 'reservas' && <ReservationsTab />}
        </div>
      </div>

      {/* Bottom Navigation */}
      <BottomNav 
        currentScreen="profile"
        onNavigateHome={onNavigateHome}
        onNavigateOffers={onNavigateOffers || (() => {})}
      />
    </div>
  );
}

function PersonalInfoTab() {
  return (
    <div className="bg-white rounded-2xl border-2 border-gray-200 p-6">
      <div className="flex items-start justify-between mb-6">
        <div>
          <h2 className="text-gray-900 text-xl mb-1">Información Personal</h2>
          <p className="text-gray-400">Actualiza tu información personal</p>
        </div>
        <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
          <Edit className="w-5 h-5 text-gray-700" />
        </button>
      </div>

      {/* Profile Picture */}
      <div className="flex justify-center mb-6">
        <div className="w-32 h-32 rounded-full overflow-hidden bg-gray-200">
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b21hbiUyMHBvcnRyYWl0fGVufDF8fHx8MTc2MDgyMDAwMHww&ixlib=rb-4.1.0&q=80&w=1080"
            alt="Profile"
            className="w-full h-full object-cover"
          />
        </div>
      </div>

      {/* Form Fields */}
      <div className="space-y-4">
        <div>
          <label className="text-gray-900 block mb-2">Nombre</label>
          <input
            type="text"
            value="Johana Andrea"
            readOnly
            className="w-full px-4 py-3 bg-gray-50 rounded-lg text-gray-600"
          />
        </div>

        <div>
          <label className="text-gray-900 block mb-2">Apellido</label>
          <input
            type="text"
            value="Gutierrez"
            readOnly
            className="w-full px-4 py-3 bg-gray-50 rounded-lg text-gray-600"
          />
        </div>

        <div>
          <label className="text-gray-900 block mb-2">Correo eléctronico</label>
          <input
            type="email"
            value="joha12@gmail.com"
            readOnly
            className="w-full px-4 py-3 bg-gray-50 rounded-lg text-gray-600"
          />
        </div>

        <div>
          <label className="text-gray-900 block mb-2">Teléfono</label>
          <input
            type="tel"
            value="+57 312 763 2376"
            readOnly
            className="w-full px-4 py-3 bg-gray-50 rounded-lg text-gray-600"
          />
        </div>

        <div>
          <label className="text-gray-900 block mb-2">Dirección de entrega</label>
          <input
            type="text"
            value="Cra. 11 #82-71, Chapinero, Bogotá, Cundinamarca"
            readOnly
            className="w-full px-4 py-3 bg-gray-50 rounded-lg text-gray-600"
          />
        </div>
      </div>
    </div>
  );
}

function FavoritesTab() {
  const favorites = [
    {
      id: 1,
      name: 'Burguer Bros',
      category: 'Hamburguesas',
      rating: 4.8,
      time: '25-30 min',
      distance: '1.2 km',
      image: 'https://images.unsplash.com/photo-1552566626-52f8b828add9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyZXN0YXVyYW50JTIwaW50ZXJpb3J8ZW58MXx8fHwxNzYwODIwMDAwfDA&ixlib=rb-4.1.0&q=80&w=1080'
    },
    {
      id: 2,
      name: 'Flor de Loto',
      category: 'Ostras',
      rating: 4.5,
      time: '40-45 min',
      distance: '3.5 km',
      image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyZXN0YXVyYW50JTIwZWxlZ2FudHxlbnwxfHx8fDE3NjA4MjAwMDB8MA&ixlib=rb-4.1.0&q=80&w=1080'
    },
    {
      id: 3,
      name: 'Perla del Este',
      category: 'Hamburguesas',
      rating: 4.8,
      time: '10-20 min',
      distance: '1.2 km',
      image: 'https://images.unsplash.com/photo-1559339352-11d035aa65de?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyZXN0YXVyYW50JTIwYmFyfGVufDF8fHx8MTc2MDgyMDAwMHww&ixlib=rb-4.1.0&q=80&w=1080'
    }
  ];

  return (
    <div className="bg-white rounded-2xl border-2 border-gray-200 p-6">
      <h2 className="text-gray-900 text-xl mb-1">Mis Restaurantes favoritos</h2>
      <p className="text-gray-400 mb-6">Restaurantes que has marcado como favoritos</p>

      <div className="space-y-4">
        {favorites.map((restaurant) => (
          <div 
            key={restaurant.id}
            className="flex gap-4 p-4 border-2 border-gray-200 rounded-2xl hover:border-orange-300 transition-colors"
          >
            <div className="w-32 h-24 flex-shrink-0 rounded-xl overflow-hidden bg-gray-200">
              <ImageWithFallback
                src={restaurant.image}
                alt={restaurant.name}
                className="w-full h-full object-cover"
              />
            </div>
            
            <div className="flex-1 min-w-0">
              <div className="flex items-start justify-between gap-2 mb-2">
                <h3 className="text-gray-900">{restaurant.name}</h3>
                <button className="flex-shrink-0">
                  <Heart className="w-6 h-6 text-red-500 fill-red-500" />
                </button>
              </div>
              
              <p className="text-gray-500 mb-2">{restaurant.category}</p>
              
              <div className="flex items-center gap-3 text-sm text-gray-600">
                <div className="flex items-center gap-1">
                  <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                  <span>{restaurant.rating}</span>
                </div>
                <div className="flex items-center gap-1">
                  <Clock className="w-4 h-4" />
                  <span>{restaurant.time}</span>
                </div>
                <div className="flex items-center gap-1">
                  <MapPin className="w-4 h-4" />
                  <span>{restaurant.distance}</span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function ReservationsTab() {
  const reservations = [
    {
      id: 1,
      restaurant: 'Burguer Bros',
      date: '18 de Mayo, 2025',
      time: '14:00',
      people: 2,
      address: 'Cra. 11 #82-71, Chapinero, Bogotá, Cundinamarca',
      status: 'confirmada'
    },
    {
      id: 2,
      restaurant: 'Flor de Loto',
      date: '2 de Mayo, 2025',
      time: '20:00',
      people: 4,
      address: 'Cra. 58d #146-51, Bogotá',
      status: 'completada'
    }
  ];

  return (
    <div className="bg-white rounded-2xl border-2 border-gray-200 p-6">
      <div className="flex items-center gap-2 mb-1">
        <Calendar className="w-6 h-6 text-gray-900" />
        <h2 className="text-gray-900 text-xl">Mis Reservas</h2>
      </div>
      <p className="text-gray-400 mb-6">Historial de reservas en restaurantes</p>

      <div className="space-y-4">
        {reservations.map((reservation) => (
          <div 
            key={reservation.id}
            className="p-5 border-2 border-gray-200 rounded-2xl"
          >
            <div className="flex items-start justify-between mb-4">
              <h3 className="text-gray-900">{reservation.restaurant}</h3>
              <span className={`px-3 py-1 rounded-full text-sm ${
                reservation.status === 'confirmada'
                  ? 'bg-green-100 text-green-600'
                  : 'bg-gray-100 text-gray-600'
              }`}>
                {reservation.status === 'confirmada' ? 'Confirmada' : 'Completada'}
              </span>
            </div>

            <div className="space-y-3 mb-4">
              <div className="flex items-center gap-3 text-gray-600">
                <Calendar className="w-5 h-5" />
                <span>{reservation.date}</span>
              </div>
              <div className="flex items-center gap-3 text-gray-600">
                <Clock className="w-5 h-5" />
                <span>{reservation.time}</span>
              </div>
              <div className="flex items-center gap-3 text-gray-600">
                <Users className="w-5 h-5" />
                <span>{reservation.people} Personas</span>
              </div>
              <div className="flex items-center gap-3 text-gray-600">
                <MapPin className="w-5 h-5" />
                <span className="text-sm">{reservation.address}</span>
              </div>
            </div>

            {reservation.status === 'confirmada' && (
              <div className="flex gap-3">
                <button className="flex-1 px-4 py-2 bg-gradient-to-r from-yellow-400 to-orange-500 text-white rounded-full hover:opacity-90 transition-opacity">
                  Modificar
                </button>
                <button className="flex-1 px-4 py-2 bg-red-500 text-white rounded-full hover:bg-red-600 transition-colors">
                  Cancelar
                </button>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
