import { useState } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { User, Lock, Eye, EyeOff } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { loginUser, resetPassword } from '../lib/firebase';
import { toast } from 'sonner@2.0.3';
import appetitoLogo from 'figma:asset/e9589500a170a7f724808fcb91e955d8464ea59a.png';

interface LoginScreenProps {
  onNavigateToRegister: () => void;
  onLoginSuccess: () => void;
}

export function LoginScreen({ onNavigateToRegister, onLoginSuccess }: LoginScreenProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isResettingPassword, setIsResettingPassword] = useState(false);

  const handleLogin = async () => {
    // Validaciones
    if (!email || !password) {
      toast.error('Por favor completa todos los campos');
      return;
    }

    if (!email.includes('@')) {
      toast.error('Por favor ingresa un correo válido');
      return;
    }

    setIsLoading(true);

    try {
      const result = await loginUser(email, password);
      
      if (result.success) {
        toast.success('¡Bienvenidos a Appetito!');
        onLoginSuccess();
      } else {
        // Mensajes de error en español
        let errorMessage = 'Error al iniciar sesión';
        if (result.error?.includes('user-not-found')) {
          errorMessage = 'Usuario no encontrado';
        } else if (result.error?.includes('wrong-password')) {
          errorMessage = 'Contraseña incorrecta';
        } else if (result.error?.includes('invalid-email')) {
          errorMessage = 'Correo electrónico inválido';
        } else if (result.error?.includes('invalid-credential')) {
          errorMessage = 'Credenciales inválidas';
        }
        toast.error(errorMessage);
      }
    } catch (error) {
      toast.error('Error de conexión. Intenta nuevamente');
    } finally {
      setIsLoading(false);
    }
  };

  const handleForgotPassword = async () => {
    if (!email) {
      toast.error('Por favor ingresa tu correo electrónico primero');
      return;
    }

    if (!email.includes('@')) {
      toast.error('Por favor ingresa un correo válido');
      return;
    }

    setIsResettingPassword(true);

    try {
      const result = await resetPassword(email);
      
      if (result.success) {
        toast.success('¡Correo enviado! Revisa tu bandeja de entrada');
      } else {
        let errorMessage = 'Error al enviar el correo';
        if (result.error?.includes('user-not-found')) {
          errorMessage = 'No existe una cuenta con este correo';
        } else if (result.error?.includes('invalid-email')) {
          errorMessage = 'Correo electrónico inválido';
        }
        toast.error(errorMessage);
      }
    } catch (error) {
      toast.error('Error de conexión. Intenta nuevamente');
    } finally {
      setIsResettingPassword(false);
    }
  };

  return (
    <div className="w-full max-w-sm mx-auto">
      {/* Logo Section */}
      <div className="text-center mb-8">
        <img 
          src={appetitoLogo} 
          alt="Appetito Logo" 
          className="w-40 h-40 mx-auto mb-4 object-contain"
        />
      </div>

      {/* Login Form */}
      <div className="bg-white rounded-3xl p-6 shadow-lg">
        <h2 className="text-red-500 text-xl text-center mb-6">Iniciar sesión</h2>
        
        <div className="space-y-4">
          <div className="relative">
            <User className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <Input
              type="email"
              placeholder="Usuario (número o correo)"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="pl-10 bg-gray-100 border-0 rounded-xl h-12"
            />
          </div>
          
          <div className="relative">
            <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <Input
              type={showPassword ? "text" : "password"}
              placeholder="Contraseña"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="pl-10 pr-10 bg-gray-100 border-0 rounded-xl h-12"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400"
            >
              {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
            </button>
          </div>

          <div className="text-right -mt-2">
            <button
              type="button"
              onClick={handleForgotPassword}
              disabled={isResettingPassword}
              className="text-sm text-gray-600 hover:text-gray-800 underline"
            >
              {isResettingPassword ? 'Enviando...' : '¿Olvidaste tu contraseña?'}
            </button>
          </div>
          
          <Button 
            onClick={handleLogin}
            disabled={isLoading}
            className="w-full bg-red-500 hover:bg-red-600 text-white rounded-xl h-12 mt-6"
          >
            {isLoading ? 'Iniciando sesión...' : 'Iniciar sesión'}
          </Button>
        </div>
      </div>

      {/* Register Links */}
      <div className="text-center mt-6 space-y-2">
        <p className="text-white">
          ¿No tienes cuenta?{' '}
          <button 
            onClick={onNavigateToRegister}
            className="underline hover:no-underline"
          >
            Regístrate ahora
          </button>
        </p>
        
        <button className="text-white underline hover:no-underline">
          Regístrate como restaurante o repartidor →
        </button>
      </div>
    </div>
  );
}