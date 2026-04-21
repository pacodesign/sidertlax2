import { useState } from 'react';
import { ArrowLeft, Check, X, AlertCircle, Info, CheckCircle2, XCircle, Loader2, Search, Bell, Settings, User, Home, FileText, DollarSign } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Badge } from './ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Alert, AlertDescription, AlertTitle } from './ui/alert';

interface DesignSystemProps {
  onClose: () => void;
}

export function DesignSystem({ onClose }: DesignSystemProps) {
  const [inputValue, setInputValue] = useState('');

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <div className="border-b border-neutral-200 sticky top-0 z-10 bg-white">
        <div className="container mx-auto px-6 py-6">
          <div className="flex items-center gap-4 mb-4">
            <Button
              variant="ghost"
              size="icon"
              onClick={onClose}
              className="hover:bg-neutral-50"
            >
              <ArrowLeft className="w-5 h-5 text-neutral-700" />
            </Button>
            <div>
              <h1 className="text-4xl font-bold" style={{ color: '#691B32' }}>
                Design System
              </h1>
              <p className="text-sm text-neutral-600 mt-1">
                SIDERTLAX UI Component Library
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-6 py-8 max-w-7xl">
        {/* Color Tokens */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold mb-2" style={{ color: '#691B32' }}>
            🎨 Color Tokens
          </h2>
          <p className="text-neutral-600 mb-6">
            Paleta de colores principal del sistema
          </p>

          {/* Primary Colors */}
          <div className="mb-8">
            <h3 className="text-xl font-bold mb-4 text-neutral-800">Colores Primarios</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Card>
                <CardContent className="p-6">
                  <div 
                    className="w-full h-24 rounded-lg mb-4" 
                    style={{ backgroundColor: '#691B32' }}
                  />
                  <p className="font-bold text-sm text-neutral-800">#691B32</p>
                  <p className="text-xs text-neutral-600">Primary Base</p>
                  <p className="text-xs text-neutral-500 mt-2">Botones principales, elementos destacados</p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-6">
                  <div 
                    className="w-full h-24 rounded-lg mb-4" 
                    style={{ backgroundColor: '#A12242' }}
                  />
                  <p className="font-bold text-sm text-neutral-800">#A12242</p>
                  <p className="text-xs text-neutral-600">Primary Hover</p>
                  <p className="text-xs text-neutral-500 mt-2">Estados hover y active</p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-6">
                  <div 
                    className="w-full h-24 rounded-lg mb-4" 
                    style={{ backgroundColor: '#D0B788' }}
                  />
                  <p className="font-bold text-sm text-neutral-800">#D0B788</p>
                  <p className="text-xs text-neutral-600">Accent Soft</p>
                  <p className="text-xs text-neutral-500 mt-2">Acentos suaves, backgrounds destacados</p>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Secondary Colors */}
          <div className="mb-8">
            <h3 className="text-xl font-bold mb-4 text-neutral-800">Colores Secundarios (Tags & Módulos)</h3>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <Card>
                <CardContent className="p-6">
                  <div 
                    className="w-full h-24 rounded-lg mb-4" 
                    style={{ backgroundColor: '#8D1E2F' }}
                  />
                  <p className="font-bold text-sm text-neutral-800">#8D1E2F</p>
                  <p className="text-xs text-neutral-600">Secondary Red</p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-6">
                  <div 
                    className="w-full h-24 rounded-lg mb-4" 
                    style={{ backgroundColor: '#EA8118' }}
                  />
                  <p className="font-bold text-sm text-neutral-800">#EA8118</p>
                  <p className="text-xs text-neutral-600">Secondary Orange</p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-6">
                  <div 
                    className="w-full h-24 rounded-lg mb-4" 
                    style={{ backgroundColor: '#86B235' }}
                  />
                  <p className="font-bold text-sm text-neutral-800">#86B235</p>
                  <p className="text-xs text-neutral-600">Secondary Green</p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-6">
                  <div 
                    className="w-full h-24 rounded-lg mb-4" 
                    style={{ backgroundColor: '#582672' }}
                  />
                  <p className="font-bold text-sm text-neutral-800">#582672</p>
                  <p className="text-xs text-neutral-600">Secondary Purple</p>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Neutral Colors */}
          <div>
            <h3 className="text-xl font-bold mb-4 text-neutral-800">Colores Neutros</h3>
            <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
              {[
                { color: '#FFFFFF', name: 'White', border: true },
                { color: '#F5F5F5', name: 'Neutral 50' },
                { color: '#EDEDED', name: 'Neutral 100' },
                { color: '#DADADA', name: 'Neutral 200' },
                { color: '#C4C4C4', name: 'Neutral 300' },
                { color: '#9E9E9E', name: 'Neutral 400' },
                { color: '#717171', name: 'Neutral 500' },
                { color: '#4A4A4A', name: 'Neutral 600' },
                { color: '#333333', name: 'Neutral 700' },
                { color: '#000000', name: 'Black' },
              ].map((item, idx) => (
                <Card key={idx}>
                  <CardContent className="p-4">
                    <div 
                      className="w-full h-16 rounded-lg mb-2" 
                      style={{ 
                        backgroundColor: item.color,
                        border: item.border ? '1px solid #DADADA' : 'none'
                      }}
                    />
                    <p className="font-bold text-xs text-neutral-800">{item.color}</p>
                    <p className="text-xs text-neutral-600">{item.name}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Buttons */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold mb-2" style={{ color: '#691B32' }}>
            🔘 Botones
          </h2>
          <p className="text-neutral-600 mb-6">
            Componentes de acción principales
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Primary Buttons */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Botones Primarios</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <p className="text-sm text-neutral-600 mb-2">Default</p>
                  <Button style={{ backgroundColor: '#691B32' }} className="hover:opacity-90">
                    Botón Principal
                  </Button>
                </div>
                <div>
                  <p className="text-sm text-neutral-600 mb-2">Hover</p>
                  <Button style={{ backgroundColor: '#A12242' }}>
                    Botón Principal (Hover)
                  </Button>
                </div>
                <div>
                  <p className="text-sm text-neutral-600 mb-2">With Icon</p>
                  <Button style={{ backgroundColor: '#691B32' }} className="hover:opacity-90">
                    <Check className="w-4 h-4 mr-2" />
                    Confirmar
                  </Button>
                </div>
                <div>
                  <p className="text-sm text-neutral-600 mb-2">Disabled</p>
                  <Button disabled className="bg-neutral-300">
                    Botón Deshabilitado
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Secondary & Outline Buttons */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Botones Secundarios</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <p className="text-sm text-neutral-600 mb-2">Outline</p>
                  <Button 
                    variant="outline" 
                    className="border-2"
                    style={{ borderColor: '#691B32', color: '#691B32' }}
                  >
                    Botón Outline
                  </Button>
                </div>
                <div>
                  <p className="text-sm text-neutral-600 mb-2">Ghost</p>
                  <Button variant="ghost" className="text-neutral-700 hover:bg-neutral-100">
                    Botón Ghost
                  </Button>
                </div>
                <div>
                  <p className="text-sm text-neutral-600 mb-2">Small</p>
                  <Button size="sm" style={{ backgroundColor: '#691B32' }}>
                    Botón Pequeño
                  </Button>
                </div>
                <div>
                  <p className="text-sm text-neutral-600 mb-2">Icon Only</p>
                  <Button size="icon" style={{ backgroundColor: '#691B32' }}>
                    <Settings className="w-4 h-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Tags / Chips */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold mb-2" style={{ color: '#691B32' }}>
            🏷️ Tags / Chips
          </h2>
          <p className="text-neutral-600 mb-6">
            Etiquetas y badges para categorización
          </p>

          <Card>
            <CardContent className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Primary Tags */}
                <div>
                  <p className="font-bold mb-4 text-neutral-800">Primarios</p>
                  <div className="flex flex-wrap gap-2">
                    <Badge style={{ backgroundColor: '#691B3215', color: '#691B32' }}>
                      Tag Principal
                    </Badge>
                    <Badge style={{ backgroundColor: '#D0B78820', color: '#8D7A4F' }}>
                      Tag Acento
                    </Badge>
                    <Badge className="bg-neutral-200 text-neutral-700">
                      Tag Neutro
                    </Badge>
                  </div>
                </div>

                {/* Secondary Tags */}
                <div>
                  <p className="font-bold mb-4 text-neutral-800">Secundarios (Módulos)</p>
                  <div className="flex flex-wrap gap-2">
                    <Badge style={{ backgroundColor: '#8D1E2F15', color: '#8D1E2F' }}>
                      <DollarSign className="w-3 h-3 mr-1" />
                      Gasto
                    </Badge>
                    <Badge style={{ backgroundColor: '#EA811815', color: '#EA8118' }}>
                      <FileText className="w-3 h-3 mr-1" />
                      Indicadores
                    </Badge>
                    <Badge style={{ backgroundColor: '#86B23515', color: '#86B235' }}>
                      <CheckCircle2 className="w-3 h-3 mr-1" />
                      Compromisos
                    </Badge>
                    <Badge style={{ backgroundColor: '#58267215', color: '#582672' }}>
                      <FileText className="w-3 h-3 mr-1" />
                      Normatividad
                    </Badge>
                  </div>
                </div>

                {/* Status Tags */}
                <div>
                  <p className="font-bold mb-4 text-neutral-800">Estados</p>
                  <div className="flex flex-wrap gap-2">
                    <Badge style={{ backgroundColor: '#86B23515', color: '#86B235' }}>
                      <CheckCircle2 className="w-3 h-3 mr-1" />
                      Validado
                    </Badge>
                    <Badge style={{ backgroundColor: '#EA811815', color: '#EA8118' }}>
                      <AlertCircle className="w-3 h-3 mr-1" />
                      En revisión
                    </Badge>
                    <Badge style={{ backgroundColor: '#8D1E2F15', color: '#8D1E2F' }}>
                      <XCircle className="w-3 h-3 mr-1" />
                      Rechazado
                    </Badge>
                    <Badge className="bg-neutral-200 text-neutral-700">
                      <Loader2 className="w-3 h-3 mr-1" />
                      Borrador
                    </Badge>
                  </div>
                </div>

                {/* Count Tags */}
                <div>
                  <p className="font-bold mb-4 text-neutral-800">Con Contador</p>
                  <div className="flex flex-wrap gap-2">
                    <Badge style={{ backgroundColor: '#691B32', color: '#FFFFFF' }}>
                      60 Dependencias
                    </Badge>
                    <Badge style={{ backgroundColor: '#D0B78850', color: '#5D5138' }}>
                      300 Compromisos
                    </Badge>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Inputs */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold mb-2" style={{ color: '#691B32' }}>
            🧱 Inputs
          </h2>
          <p className="text-neutral-600 mb-6">
            Campos de entrada de datos
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Estados de Input</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <label className="text-sm text-neutral-700 mb-2 block">Default</label>
                  <Input 
                    placeholder="Escriba aquí..."
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                  />
                </div>
                <div>
                  <label className="text-sm text-neutral-700 mb-2 block">Focus</label>
                  <Input 
                    placeholder="Campo enfocado"
                    className="ring-2"
                    style={{ ringColor: '#691B32' }}
                  />
                </div>
                <div>
                  <label className="text-sm text-neutral-700 mb-2 block">Error</label>
                  <Input 
                    placeholder="Campo con error"
                    className="border-red-500"
                  />
                  <p className="text-xs text-red-600 mt-1">Este campo es requerido</p>
                </div>
                <div>
                  <label className="text-sm text-neutral-400 mb-2 block">Disabled</label>
                  <Input 
                    placeholder="Campo deshabilitado"
                    disabled
                  />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Variantes de Input</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <label className="text-sm text-neutral-700 mb-2 block">Con Icono</label>
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-neutral-400" />
                    <Input 
                      placeholder="Buscar..."
                      className="pl-10"
                    />
                  </div>
                </div>
                <div>
                  <label className="text-sm text-neutral-700 mb-2 block">Texto de ayuda</label>
                  <Input 
                    placeholder="usuario@ejemplo.com"
                  />
                  <p className="text-xs text-neutral-500 mt-1">Ingrese un correo válido</p>
                </div>
                <div>
                  <label className="text-sm text-neutral-700 mb-2 block">Numérico</label>
                  <Input 
                    type="number"
                    placeholder="0.00"
                    className="text-right"
                  />
                </div>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Cards */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold mb-2" style={{ color: '#691B32' }}>
            📦 Cards
          </h2>
          <p className="text-neutral-600 mb-6">
            Contenedores de información
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card className="border-2 border-neutral-200">
              <CardHeader>
                <CardTitle className="text-neutral-800">Card Básica</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-neutral-600">
                  Contenedor estándar con borde y padding.
                </p>
              </CardContent>
            </Card>

            <Card className="border-2" style={{ borderColor: '#691B32' }}>
              <CardHeader>
                <CardTitle style={{ color: '#691B32' }}>Card Destacada</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-neutral-600">
                  Con borde primario para énfasis.
                </p>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-neutral-50 to-neutral-100 border-0">
              <CardHeader>
                <CardTitle className="text-neutral-800">Card con Gradiente</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-neutral-600">
                  Con fondo sutil en gradiente.
                </p>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Alerts */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold mb-2" style={{ color: '#691B32' }}>
            🔔 Alerts / Status Components
          </h2>
          <p className="text-neutral-600 mb-6">
            Mensajes de estado y notificaciones
          </p>

          <div className="space-y-4">
            <Alert className="border-2" style={{ borderColor: '#86B235', backgroundColor: '#86B23510' }}>
              <CheckCircle2 className="h-4 w-4" style={{ color: '#86B235' }} />
              <AlertTitle style={{ color: '#86B235' }}>Éxito</AlertTitle>
              <AlertDescription className="text-neutral-700">
                La operación se completó correctamente.
              </AlertDescription>
            </Alert>

            <Alert className="border-2" style={{ borderColor: '#1976D2', backgroundColor: '#1976D210' }}>
              <Info className="h-4 w-4" style={{ color: '#1976D2' }} />
              <AlertTitle style={{ color: '#1976D2' }}>Información</AlertTitle>
              <AlertDescription className="text-neutral-700">
                Este es un mensaje informativo para el usuario.
              </AlertDescription>
            </Alert>

            <Alert className="border-2" style={{ borderColor: '#EA8118', backgroundColor: '#EA811810' }}>
              <AlertCircle className="h-4 w-4" style={{ color: '#EA8118' }} />
              <AlertTitle style={{ color: '#EA8118' }}>Advertencia</AlertTitle>
              <AlertDescription className="text-neutral-700">
                Por favor revise esta información antes de continuar.
              </AlertDescription>
            </Alert>

            <Alert className="border-2" style={{ borderColor: '#8D1E2F', backgroundColor: '#8D1E2F10' }}>
              <XCircle className="h-4 w-4" style={{ color: '#8D1E2F' }} />
              <AlertTitle style={{ color: '#8D1E2F' }}>Error</AlertTitle>
              <AlertDescription className="text-neutral-700">
                Ocurrió un error al procesar la solicitud.
              </AlertDescription>
            </Alert>
          </div>
        </section>

        {/* Icon Buttons */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold mb-2" style={{ color: '#691B32' }}>
            🖱️ Icon Buttons
          </h2>
          <p className="text-neutral-600 mb-6">
            Botones con iconos de acción (colores neutros)
          </p>

          <Card>
            <CardContent className="p-6">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                <div className="text-center">
                  <Button size="icon" variant="ghost" className="hover:bg-neutral-100 mb-2">
                    <Home className="w-5 h-5 text-neutral-700" />
                  </Button>
                  <p className="text-xs text-neutral-600">Home</p>
                </div>
                <div className="text-center">
                  <Button size="icon" variant="ghost" className="hover:bg-neutral-100 mb-2">
                    <Search className="w-5 h-5 text-neutral-700" />
                  </Button>
                  <p className="text-xs text-neutral-600">Search</p>
                </div>
                <div className="text-center">
                  <Button size="icon" variant="ghost" className="hover:bg-neutral-100 mb-2">
                    <Bell className="w-5 h-5 text-neutral-700" />
                  </Button>
                  <p className="text-xs text-neutral-600">Notifications</p>
                </div>
                <div className="text-center">
                  <Button size="icon" variant="ghost" className="hover:bg-neutral-100 mb-2">
                    <Settings className="w-5 h-5 text-neutral-700" />
                  </Button>
                  <p className="text-xs text-neutral-600">Settings</p>
                </div>
                <div className="text-center">
                  <Button size="icon" variant="ghost" className="hover:bg-neutral-100 mb-2">
                    <User className="w-5 h-5 text-neutral-700" />
                  </Button>
                  <p className="text-xs text-neutral-600">Profile</p>
                </div>
                <div className="text-center">
                  <Button size="icon" variant="ghost" className="hover:bg-neutral-100 mb-2">
                    <X className="w-5 h-5 text-neutral-700" />
                  </Button>
                  <p className="text-xs text-neutral-600">Close</p>
                </div>
                <div className="text-center">
                  <Button size="icon" variant="ghost" className="hover:bg-neutral-100 mb-2">
                    <Check className="w-5 h-5 text-neutral-700" />
                  </Button>
                  <p className="text-xs text-neutral-600">Confirm</p>
                </div>
                <div className="text-center">
                  <Button size="icon" variant="ghost" className="hover:bg-neutral-100 mb-2">
                    <ArrowLeft className="w-5 h-5 text-neutral-700" />
                  </Button>
                  <p className="text-xs text-neutral-600">Back</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Footer */}
        <footer className="border-t border-neutral-200 pt-8 mt-16">
          <div className="text-center">
            <p className="text-sm text-neutral-600">
              SIDERTLAX Design System v1.0
            </p>
            <p className="text-xs text-neutral-500 mt-2">
              Sistema de Información del Desempeño para Resultados del Estado de Tlaxcala
            </p>
          </div>
        </footer>
      </div>
    </div>
  );
}
