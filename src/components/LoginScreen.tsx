import { useState } from 'react';
import cgpiLogoWhite from 'figma:asset/291258f4647a47d5b6b7a797f2aa3e8d49249464.png';
import sidertlaxLogo from 'figma:asset/97c9ba8aa035f5673f197ad71500c9e70e6a02e3.png';
import { Lock, User, AlertCircle, Eye, EyeOff } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Alert, AlertDescription } from './ui/alert';
import { Separator } from './ui/separator';
import { motion } from 'motion/react';

interface LoginScreenProps {
  onLogin: (username: string, userType: 'admin' | 'enlace') => void;
  onShowMagicLink?: () => void;
  onShowDesignSystem?: () => void;
}

export function LoginScreen({ onLogin, onShowMagicLink, onShowDesignSystem }: LoginScreenProps) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    // Simular delay de autenticación
    setTimeout(() => {
      if (username === 'admin' && password === '12345') {
        onLogin('admin', 'admin');
      } else if (username === 'enlace' && password === '12345') {
        onLogin('enlace', 'enlace');
      } else {
        setError('Usuario o contraseña incorrectos. Por favor, verifique sus credenciales.');
        setIsLoading(false);
      }
    }, 800);
  };

  return (
    <div 
      className="min-h-screen flex items-center justify-center p-6"
      style={{
        background: 'linear-gradient(135deg, #691B32 0%, #A12242 50%, #691B32 100%)',
      }}
    >
      <div className="w-full max-w-2xl">
        {/* Logo y header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-8"
        >
          <div className="flex items-center gap-6">
            <img 
              src={cgpiLogoWhite} 
              alt="CGPI - Coordinación General de Planeación e Inversión" 
              className="h-24 w-auto object-contain flex-shrink-0"
            />
            <Separator orientation="vertical" className="h-24 bg-white/50" />
            <div className="text-left">
              <img 
                src={sidertlaxLogo} 
                alt="SIDERTLAX - Sistema de Información del Desempeño para Resultados" 
                className="h-16 w-auto object-contain"
              />
            </div>
          </div>
        </motion.div>

        {/* Card de login */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <Card className="shadow-2xl border-0">
            <CardHeader className="space-y-1 pb-6">
              <CardTitle className="text-2xl text-center" style={{ color: '#691B32', fontWeight: 'bold' }}>
                Iniciar Sesión
              </CardTitle>
              <p className="text-center text-sm text-neutral-600">
                Ingrese sus credenciales para acceder al sistema
              </p>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="username" className="text-sm text-neutral-700">
                    Usuario
                  </Label>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-neutral-400" />
                    <Input
                      id="username"
                      type="text"
                      placeholder="Ingrese su usuario"
                      value={username}
                      onChange={(e) => setUsername(e.target.value)}
                      className="pl-10"
                      disabled={isLoading}
                      required
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="password" className="text-sm text-neutral-700">
                    Contraseña
                  </Label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-neutral-400" />
                    <Input
                      id="password"
                      type={showPassword ? 'text' : 'password'}
                      placeholder="Ingrese su contraseña"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="pl-10 pr-10"
                      disabled={isLoading}
                      required
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 transform -translate-y-1/2 text-neutral-400 hover:text-neutral-600"
                      disabled={isLoading}
                    >
                      {showPassword ? (
                        <EyeOff className="w-4 h-4" />
                      ) : (
                        <Eye className="w-4 h-4" />
                      )}
                    </button>
                  </div>
                </div>

                {error && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                  >
                    <Alert className="border-2" style={{ borderColor: '#8D1E2F', backgroundColor: '#8D1E2F10' }}>
                      <AlertCircle className="w-4 h-4" style={{ color: '#8D1E2F' }} />
                      <AlertDescription className="text-sm" style={{ color: '#8D1E2F' }}>
                        {error}
                      </AlertDescription>
                    </Alert>
                  </motion.div>
                )}

                <Button
                  type="submit"
                  className="w-full text-white transition-all duration-200"
                  style={{ backgroundColor: '#691B32' }}
                  onMouseEnter={(e) => {
                    (e.target as HTMLButtonElement).style.backgroundColor = '#A12242';
                  }}
                  onMouseLeave={(e) => {
                    (e.target as HTMLButtonElement).style.backgroundColor = '#691B32';
                  }}
                  disabled={isLoading}
                >
                  {isLoading ? (
                    <div className="flex items-center gap-2">
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      <span>Iniciando sesión...</span>
                    </div>
                  ) : (
                    'Iniciar Sesión'
                  )}
                </Button>
              </form>

              {onShowMagicLink && (
                <div className="mt-4 text-center">
                  <Separator className="mb-4 bg-neutral-200" />
                  <p className="text-xs text-neutral-600 mb-2">
                    ¿Prefieres acceder sin contraseña?
                  </p>
                  <button
                    type="button"
                    onClick={onShowMagicLink}
                    className="text-sm hover:underline transition-colors"
                    style={{ color: '#691B32', fontWeight: 'bold' }}
                  >
                    Iniciar sesión con enlace mágico →
                  </button>
                </div>
              )}

              <div className="mt-6 pt-6 border-t border-neutral-200">
                <div className="rounded-lg p-4" style={{ backgroundColor: '#D0B78820' }}>
                  <p className="text-xs mb-2" style={{ fontWeight: 'bold', color: '#5D5138' }}>
                    Credenciales de demostración:
                  </p>
                  <div className="space-y-1 text-xs" style={{ color: '#5D5138' }}>
                    <p>
                      <strong>Admin:</strong> admin / 12345
                    </p>
                    <p>
                      <strong>Enlace:</strong> enlace / 12345
                    </p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Footer */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="mt-6"
        >
          <div className="text-center text-white/80 text-xs">
            <p>© 2025 Gobierno del Estado de Tlaxcala</p>
            <p className="mt-1">Coordinación General de Planeación e Inversión (CGPI)</p>
          </div>
          
          {/* Design System Link */}
          {onShowDesignSystem && (
            <div className="text-center mt-4">
              <button
                type="button"
                onClick={onShowDesignSystem}
                className="text-xs text-white/60 hover:text-white/90 underline transition-colors"
              >
                Design System
              </button>
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
}