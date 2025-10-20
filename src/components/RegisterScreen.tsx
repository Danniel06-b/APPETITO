import { useState } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Checkbox } from './ui/checkbox';
import { Calendar, CalendarIcon } from 'lucide-react';
import { Popover, PopoverContent, PopoverTrigger } from './ui/popover';
import { Calendar as CalendarComponent } from './ui/calendar';
import { registerUser } from '../lib/firebase';
import { toast } from 'sonner@2.0.3';


interface RegisterScreenProps {
  onNavigateToLogin: () => void;
}

export function RegisterScreen({ onNavigateToLogin }: RegisterScreenProps) {
  const [formData, setFormData] = useState({
    nombre: '',
    apellido: '',
    email: '',
    telefono: '',
    direccion: '',
    password: ''
  });
  const [birthDate, setBirthDate] = useState<Date>();
  const [acceptTerms, setAcceptTerms] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleRegister = async () => {
    // Validaciones
    if (!acceptTerms) {
      toast.error('Debes aceptar los términos y condiciones');
      return;
    }

    if (!formData.nombre || !formData.apellido || !formData.email || !formData.password) {
      toast.error('Por favor completa todos los campos obligatorios');
      return;
    }

    if (!formData.email.includes('@')) {
      toast.error('Por favor ingresa un correo válido');
      return;
    }

    if (formData.password.length < 6) {
      toast.error('La contraseña debe tener al menos 6 caracteres');
      return;
    }

    setIsLoading(true);

    try {
      const result = await registerUser(formData.email, formData.password);
      
      if (result.success) {
        toast.success('¡Cuenta creada exitosamente!');
        // Aquí podrías guardar la información adicional del usuario en Firestore
        // Por ahora solo navegamos al login
        setTimeout(() => {
          onNavigateToLogin();
        }, 1500);
      } else {
        // Mensajes de error en español
        let errorMessage = 'Error al crear la cuenta';
        if (result.error?.includes('email-already-in-use')) {
          errorMessage = 'Este correo ya está registrado';
        } else if (result.error?.includes('invalid-email')) {
          errorMessage = 'Correo electrónico inválido';
        } else if (result.error?.includes('weak-password')) {
          errorMessage = 'La contraseña es muy débil';
        }
        toast.error(errorMessage);
      }
    } catch (error) {
      toast.error('Error de conexión. Intenta nuevamente');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="w-full max-w-sm mx-auto">
      {/* Registration Form */}
      <div className="bg-white rounded-3xl p-6 shadow-lg">
        <h2 className="text-red-500 text-xl text-center mb-6">Registro</h2>
        
        <div className="space-y-4">
          <Input
            type="text"
            placeholder="Nombre"
            value={formData.nombre}
            onChange={(e) => handleInputChange('nombre', e.target.value)}
            className="bg-gray-100 border-0 rounded-xl h-12"
          />
          
          <Input
            type="text"
            placeholder="Apellido"
            value={formData.apellido}
            onChange={(e) => handleInputChange('apellido', e.target.value)}
            className="bg-gray-100 border-0 rounded-xl h-12"
          />
          
          <Popover>
            <PopoverTrigger asChild>
              <Button
                variant="outline"
                className="w-full justify-start bg-gray-100 border-0 rounded-xl h-12 text-gray-500"
              >
                <CalendarIcon className="mr-2 h-4 w-4" />
                {birthDate ? birthDate.toLocaleDateString('es-ES') : "Seleccionar fecha"}
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0" align="start">
              <CalendarComponent
                mode="single"
                selected={birthDate}
                onSelect={setBirthDate}
                initialFocus
                captionLayout="dropdown-buttons"
                fromYear={1940}
                toYear={new Date().getFullYear()}
                defaultMonth={birthDate || new Date(2000, 0)}
              />
            </PopoverContent>
          </Popover>
          
          <Input
            type="email"
            placeholder="Correo electrónico"
            value={formData.email}
            onChange={(e) => handleInputChange('email', e.target.value)}
            className="bg-gray-100 border-0 rounded-xl h-12"
          />
          
          <Input
            type="tel"
            placeholder="Número de celular"
            value={formData.telefono}
            onChange={(e) => handleInputChange('telefono', e.target.value)}
            className="bg-gray-100 border-0 rounded-xl h-12"
          />
          
          <Input
            type="text"
            placeholder="Dirección"
            value={formData.direccion}
            onChange={(e) => handleInputChange('direccion', e.target.value)}
            className="bg-gray-100 border-0 rounded-xl h-12"
          />
          
          <Input
            type="password"
            placeholder="Contraseña"
            value={formData.password}
            onChange={(e) => handleInputChange('password', e.target.value)}
            className="bg-gray-100 border-0 rounded-xl h-12"
          />
          
          <div className="flex items-center space-x-2 pt-4">
            <Checkbox 
              id="terms" 
              checked={acceptTerms}
              onCheckedChange={(checked) => setAcceptTerms(checked as boolean)}
            />
            <label htmlFor="terms" className="text-sm text-gray-600">
              Términos y condiciones
            </label>
          </div>
          
          <Button 
            onClick={handleRegister}
            disabled={isLoading}
            className="w-full bg-red-500 hover:bg-red-600 text-white rounded-xl h-12 mt-6"
          >
            {isLoading ? 'Creando cuenta...' : 'Registrarte'}
          </Button>
        </div>
      </div>

      {/* Back to Login Link */}
      <div className="text-center mt-6">
        <p className="text-white">
          ¿Ya tienes cuenta?{' '}
          <button 
            onClick={onNavigateToLogin}
            className="underline hover:no-underline"
          >
            Iniciar sesión
          </button>
        </p>
      </div>
    </div>
  );
}