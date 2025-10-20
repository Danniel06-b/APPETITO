import { Search, Bell, ChevronLeft, Home, Droplets, ShoppingCart, User, Calendar as CalendarIcon } from 'lucide-react';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Button } from './ui/button';
import { Calendar } from './ui/calendar';
import { Popover, PopoverContent, PopoverTrigger } from './ui/popover';
import { useState } from 'react';
import { format } from 'date-fns';
import { es } from 'date-fns/locale';
import { toast } from 'sonner@2.0.3';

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

interface ReservationFormScreenProps {
  onNavigateBack: () => void;
  onNavigateHome: () => void;
  onNavigateToConfirmation: (reservationData: {
    date: string;
    time: string;
    people: string;
    name: string;
    email: string;
    phone: string;
  }) => void;
  restaurant: RestaurantData;
}

export function ReservationFormScreen({ onNavigateBack, onNavigateHome, onNavigateToConfirmation, restaurant }: ReservationFormScreenProps) {
  const [date, setDate] = useState<Date>();
  const [time, setTime] = useState<string>('');
  const [people, setPeople] = useState<string>('');
  const [name, setName] = useState<string>('');
  const [email, setEmail] = useState<string>('');
  const [phone, setPhone] = useState<string>('');

  const handleSubmit = () => {
    if (!date || !time || !people || !name || !email || !phone) {
      toast.error('Por favor completa todos los campos');
      return;
    }

    // Formatear la fecha
    const formattedDate = format(date, "d 'de' MMMM yyyy", { locale: es });

    // Navegar a la pantalla de confirmación con los datos
    onNavigateToConfirmation({
      date: formattedDate,
      time,
      people,
      name,
      email,
      phone
    });
  };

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
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 overflow-y-auto px-4 pb-32">
        <div className="mt-6">
          <h1 className="text-gray-800 text-2xl mb-6">Reserva tu mesa</h1>

          {/* Fecha */}
          <div className="mb-5">
            <Label htmlFor="date" className="text-gray-800 mb-2 block">Fecha</Label>
            <Popover>
              <PopoverTrigger asChild>
                <Button
                  variant="outline"
                  className="w-full justify-start text-left h-12 bg-gray-50 border-gray-200 hover:bg-gray-100"
                >
                  <CalendarIcon className="mr-2 h-4 w-4" />
                  {date ? format(date, 'PPP', { locale: es }) : <span className="text-gray-400">Seleccionar Fecha</span>}
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0" align="start">
                <Calendar
                  mode="single"
                  selected={date}
                  onSelect={setDate}
                  locale={es}
                  initialFocus
                />
              </PopoverContent>
            </Popover>
          </div>

          {/* Hora */}
          <div className="mb-5">
            <Label htmlFor="time" className="text-gray-800 mb-2 block">Hora</Label>
            <Select value={time} onValueChange={setTime}>
              <SelectTrigger className="w-full h-12 bg-gray-50 border-gray-200">
                <SelectValue placeholder="Seleccionar Hora" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="12:00">12:00</SelectItem>
                <SelectItem value="12:30">12:30</SelectItem>
                <SelectItem value="13:00">13:00</SelectItem>
                <SelectItem value="13:30">13:30</SelectItem>
                <SelectItem value="14:00">14:00</SelectItem>
                <SelectItem value="14:30">14:30</SelectItem>
                <SelectItem value="15:00">15:00</SelectItem>
                <SelectItem value="18:00">18:00</SelectItem>
                <SelectItem value="18:30">18:30</SelectItem>
                <SelectItem value="19:00">19:00</SelectItem>
                <SelectItem value="19:30">19:30</SelectItem>
                <SelectItem value="20:00">20:00</SelectItem>
                <SelectItem value="20:30">20:30</SelectItem>
                <SelectItem value="21:00">21:00</SelectItem>
                <SelectItem value="21:30">21:30</SelectItem>
                <SelectItem value="22:00">22:00</SelectItem>
                <SelectItem value="22:30">22:30</SelectItem>
                <SelectItem value="23:00">23:00</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Personas */}
          <div className="mb-5">
            <Label htmlFor="people" className="text-gray-800 mb-2 block">Personas</Label>
            <Select value={people} onValueChange={setPeople}>
              <SelectTrigger className="w-full h-12 bg-gray-50 border-gray-200">
                <SelectValue placeholder="Seleccionar Personas" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="1">1 persona</SelectItem>
                <SelectItem value="2">2 personas</SelectItem>
                <SelectItem value="3">3 personas</SelectItem>
                <SelectItem value="4">4 personas</SelectItem>
                <SelectItem value="5">5 personas</SelectItem>
                <SelectItem value="6">6 personas</SelectItem>
                <SelectItem value="7">7 personas</SelectItem>
                <SelectItem value="8">8 personas</SelectItem>
                <SelectItem value="9">9 personas</SelectItem>
                <SelectItem value="10">10 personas</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Nombre */}
          <div className="mb-5">
            <Label htmlFor="name" className="text-gray-800 mb-2 block">Nombre</Label>
            <Input
              id="name"
              type="text"
              placeholder="Tu nombre completo"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full h-12 bg-gray-50 border-gray-200"
            />
          </div>

          {/* Email */}
          <div className="mb-5">
            <Label htmlFor="email" className="text-gray-800 mb-2 block">Email</Label>
            <Input
              id="email"
              type="email"
              placeholder="tu@email.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full h-12 bg-gray-50 border-gray-200"
            />
          </div>

          {/* Teléfono */}
          <div className="mb-6">
            <Label htmlFor="phone" className="text-gray-800 mb-2 block">Teléfono</Label>
            <Input
              id="phone"
              type="tel"
              placeholder="+57 321 ___ ____"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="w-full h-12 bg-gray-50 border-gray-200"
            />
          </div>

          {/* Reserve Button */}
          <button 
            onClick={handleSubmit}
            className="w-full bg-gradient-to-r from-orange-500 to-orange-600 text-white rounded-full py-4 flex items-center justify-center gap-2 shadow-lg mb-6"
          >
            <CalendarIcon className="w-5 h-5" />
            <span className="text-lg">Reserva Ahora</span>
          </button>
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
