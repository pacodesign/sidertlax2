import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { motion } from 'motion/react';
import {
  ArrowLeft,
  Plus,
  AlertCircle,
  CheckCircle2,
  Clock,
  AlertTriangle,
  Info,
} from 'lucide-react';
import { FichaTecnicaIndicador } from './FichaTecnicaIndicador';

interface Indicador {
  id: string;
  numero: number;
  nivelMIR: 'Fin' | 'Propósito' | 'Componente' | 'Actividad' | 'FiME' | 'FiSeG';
  nombre: string;
  unidadResponsable: string;
  objetivo: string;
  estado: 'En revisión' | 'Completo' | 'Observado';
  observacion?: string;
  fechaObservacion?: string;
}

interface ProgramaPresupuestarioDetalleProps {
  onBack: () => void;
  programa: {
    clave: string;
    nombre: string;
  };
  isAdmin?: boolean;
  dependencia?: string;
}

export function ProgramaPresupuestarioDetalle({ onBack, programa, isAdmin = false, dependencia }: ProgramaPresupuestarioDetalleProps) {
  const [indicadores, setIndicadores] = useState<Indicador[]>([
    {
      id: '1',
      numero: 1,
      nivelMIR: 'Propósito',
      nombre: 'Porcentaje de cobertura educativa en nivel medio superior',
      unidadResponsable: 'Dirección de Planeación Educativa',
      objetivo: 'Los estudiantes del estado de Tlaxcala acceden a los servicios de educación media superior',
      estado: 'Completo',
    },
    {
      id: '2',
      numero: 2,
      nivelMIR: 'Componente',
      nombre: 'Porcentaje de eficiencia terminal en nivel medio superior',
      unidadResponsable: 'Dirección de Evaluación Educativa',
      objetivo: 'Servicios de educación media superior proporcionados',
      estado: 'En revisión',
      observacion: 'El indicador está actualmente en proceso de revisión por parte del área de validación. Se está verificando la metodología de cálculo y la pertinencia de las fuentes de información declaradas.',
      fechaObservacion: '8 de marzo de 2026',
    },
    {
      id: '3',
      numero: 3,
      nivelMIR: 'Actividad',
      nombre: 'Porcentaje de docentes capacitados',
      unidadResponsable: 'Dirección de Desarrollo Profesional Docente',
      objetivo: 'Formación y capacitación docente continua realizada',
      estado: 'Observado',
      observacion: 'Se requiere completar la sección de "Medios de verificación" con información más específica sobre el registro de asistencia a capacitaciones. Además, es necesario ajustar la fórmula de cálculo para que coincida con la metodología establecida en los lineamientos CONAC.',
      fechaObservacion: '5 de marzo de 2026',
    },
  ]);

  const [fichaMode, setFichaMode] = useState<'edit' | 'view' | null>(null);
  const [selectedIndicadorId, setSelectedIndicadorId] = useState<string | null>(null);

  // Información del sistema (solo lectura)
  const infoSistema = {
    ramo: '11 - Educación Pública',
    claveDependencia: 'SEPE',
    nombreDependencia: 'Secretaría de Educación Pública del Estado',
    clavePrograma: programa.clave,
    nombrePrograma: programa.nombre,
  };

  const getEstadoBadgeStyle = (estado: Indicador['estado']) => {
    switch (estado) {
      case 'Completo':
        return { backgroundColor: '#86B23515', color: '#86B235', borderColor: '#86B235' };
      case 'Observado':
        return { backgroundColor: '#8D1E2F15', color: '#8D1E2F', borderColor: '#8D1E2F' };
      case 'En revisión':
        return { backgroundColor: '#58267215', color: '#582672', borderColor: '#582672' };
      default:
        return { backgroundColor: '#6B728015', color: '#6B7280', borderColor: '#6B7280' };
    }
  };

  const getEstadoIcon = (estado: Indicador['estado']) => {
    switch (estado) {
      case 'Completo':
        return <CheckCircle2 className="w-3.5 h-3.5" />;
      case 'Observado':
        return <AlertTriangle className="w-3.5 h-3.5" />;
      case 'En revisión':
        return <Clock className="w-3.5 h-3.5" />;
      default:
        return null;
    }
  };

  const getNivelMIRBadgeStyle = () => {
    // Estilo neutro beige para todos los niveles
    return { 
      backgroundColor: '#D0B78820', 
      color: '#8B7355', 
      borderColor: '#D0B788' 
    };
  };

  const handleAgregarIndicador = () => {
    const nuevoNumero = indicadores.length + 1;
    const nuevoId = Date.now().toString();
    const nuevoIndicador: Indicador = {
      id: nuevoId,
      numero: nuevoNumero,
      nivelMIR: 'Actividad',
      nombre: '',
      unidadResponsable: '',
      objetivo: '',
      estado: 'En revisión',
    };
    setIndicadores([...indicadores, nuevoIndicador]);
    // Navegar automáticamente a crear el nuevo indicador
    setSelectedIndicadorId(nuevoId);
    setFichaMode('create');
  };

  const handleVer = (id: string) => {
    setSelectedIndicadorId(id);
    setFichaMode('view');
  };

  // Si está viendo o editando una ficha técnica
  if (fichaMode && selectedIndicadorId) {
    const indicadorActual = indicadores.find(ind => ind.id === selectedIndicadorId);
    return (
      <FichaTecnicaIndicador
        onBack={() => {
          setFichaMode(null);
          setSelectedIndicadorId(null);
        }}
        indicadorId={selectedIndicadorId}
        mode={fichaMode}
        isAdmin={isAdmin}
        estatusIndicador={indicadorActual?.estado as any}
        dependencia={dependencia}
        programaPresupuestario={`${programa.clave} - ${programa.nombre}`}
        observacion={indicadorActual?.observacion}
        fechaObservacion={indicadorActual?.fechaObservacion}
      />
    );
  }

  return (
    <div className="container mx-auto px-6 py-8">
      {/* Encabezado */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="mb-8"
      >
        <Button
          variant="outline"
          onClick={onBack}
          className="mb-4"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Volver al listado
        </Button>

        <div className="flex items-center justify-between mb-4">
          <div>
            <h1 className="text-3xl mb-2" style={{ color: '#582672', fontWeight: 'bold' }}>
              Programa Presupuestario
            </h1>
            <div className="h-1 w-24 rounded-full" style={{ backgroundColor: '#582672' }} />
          </div>
        </div>
      </motion.div>

      {/* Tarjeta de información del sistema - Estilo Bento Box */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="mb-8"
      >
        <Card className="border border-gray-200 bg-white">
          <CardHeader className="border-b border-gray-100 pb-4">
            <CardTitle className="text-lg" style={{ color: '#582672', fontWeight: 'bold' }}>
              Información del Programa
            </CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            <div className="grid grid-cols-1 md:grid-cols-2">
              {/* Ramo */}
              <div className="p-6 border-b md:border-b md:border-r border-gray-100">
                <p className="text-xs text-gray-500 mb-2 uppercase tracking-wide">Ramo</p>
                <p className="text-sm" style={{ fontWeight: '600', color: '#1F2937' }}>{infoSistema.ramo}</p>
              </div>
              
              {/* Clave de Dependencia */}
              <div className="p-6 border-b border-gray-100">
                <p className="text-xs text-gray-500 mb-2 uppercase tracking-wide">Clave de Dependencia</p>
                <p className="text-sm" style={{ fontWeight: '600', color: '#1F2937' }}>{infoSistema.claveDependencia}</p>
              </div>
              
              {/* Nombre de Dependencia */}
              <div className="p-6 border-b md:border-b md:border-r border-gray-100">
                <p className="text-xs text-gray-500 mb-2 uppercase tracking-wide">Nombre de Dependencia</p>
                <p className="text-sm" style={{ fontWeight: '600', color: '#1F2937' }}>{infoSistema.nombreDependencia}</p>
              </div>
              
              {/* Clave del Programa Presupuestario */}
              <div className="p-6 border-b border-gray-100">
                <p className="text-xs text-gray-500 mb-2 uppercase tracking-wide">Clave del Programa Presupuestario</p>
                <Badge 
                  variant="outline" 
                  className="text-sm font-mono"
                  style={{ borderColor: '#691B32', color: '#691B32', backgroundColor: '#691B3210' }}
                >
                  {infoSistema.clavePrograma}
                </Badge>
              </div>
              
              {/* Nombre del Programa Presupuestario */}
              <div className="p-6 md:col-span-2">
                <p className="text-xs text-gray-500 mb-2 uppercase tracking-wide">Nombre del Programa Presupuestario</p>
                <p className="text-sm" style={{ fontWeight: '600', color: '#1F2937' }}>{infoSistema.nombrePrograma}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Listado de Indicadores */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.1 }}
      >
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="text-xl" style={{ color: '#582672', fontWeight: 'bold' }}>
                Listado de Indicadores
              </CardTitle>
              {indicadores.length < 10 && (
                <Button
                  onClick={handleAgregarIndicador}
                  style={{ backgroundColor: '#691B32' }}
                  className="hover:opacity-90"
                >
                  <Plus className="w-4 h-4 mr-2" />
                  Agregar indicador
                </Button>
              )}
            </div>
          </CardHeader>
          <CardContent>
            {indicadores.length === 0 ? (
              // Empty State
              <div className="text-center py-12">
                <div className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4" style={{ backgroundColor: '#58267215' }}>
                  <AlertCircle className="w-8 h-8" style={{ color: '#582672' }} />
                </div>
                <p className="text-lg mb-2" style={{ color: '#582672', fontWeight: 'bold' }}>
                  No hay indicadores registrados
                </p>
                <p className="text-sm text-gray-600 mb-6">
                  Comienza agregando tu primer indicador para este programa presupuestario
                </p>
                <Button
                  onClick={handleAgregarIndicador}
                  style={{ backgroundColor: '#691B32' }}
                  className="hover:opacity-90"
                >
                  <Plus className="w-4 h-4 mr-2" />
                  Agregar primer indicador
                </Button>
              </div>
            ) : (
              <div className="space-y-3">
                {indicadores.map((indicador, index) => (
                  <motion.div
                    key={indicador.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, delay: index * 0.05 }}
                    onClick={() => handleVer(indicador.id)}
                    className="border border-gray-200 rounded-lg p-4 hover:border-gray-300 hover:shadow-md transition-all cursor-pointer bg-white"
                  >
                    <div className="flex items-start gap-4">
                      {/* Número del indicador */}
                      <div 
                        className="w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0"
                        style={{ backgroundColor: '#58267215', color: '#582672', fontWeight: 'bold' }}
                      >
                        {indicador.numero}
                      </div>

                      {/* Contenido principal */}
                      <div className="flex-1 min-w-0">
                        {/* Fila superior: Nivel MIR y Estado */}
                        <div className="flex items-center gap-3 mb-3">
                          <Badge 
                            variant="outline"
                            style={getNivelMIRBadgeStyle()}
                            className="font-medium flex-shrink-0"
                          >
                            {indicador.nivelMIR}
                          </Badge>
                          
                          {/* Divider sutil */}
                          <div className="w-px h-5 bg-gray-300"></div>
                          
                          <Badge 
                            variant="outline"
                            style={getEstadoBadgeStyle(indicador.estado)}
                            className="flex-shrink-0 flex items-center gap-1.5"
                          >
                            {getEstadoIcon(indicador.estado)}
                            {indicador.estado}
                          </Badge>
                        </div>

                        {/* Nombre del indicador */}
                        <h3 className="text-sm mb-2" style={{ fontWeight: '600', color: '#1F2937' }}>
                          {indicador.nombre || <span className="text-gray-400 italic">Sin nombre</span>}
                        </h3>

                        {/* Grid de información */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-3">
                          {/* Unidad Responsable */}
                          <div>
                            <p className="text-xs text-gray-500 mb-1 uppercase tracking-wide">Unidad Responsable</p>
                            <p className="text-sm text-gray-700">
                              {indicador.unidadResponsable || <span className="text-gray-400 italic">No asignada</span>}
                            </p>
                          </div>

                          {/* Objetivo */}
                          <div>
                            <p className="text-xs text-gray-500 mb-1 uppercase tracking-wide">Objetivo</p>
                            <p className="text-sm text-gray-600 line-clamp-2">
                              {indicador.objetivo || <span className="text-gray-400 italic">Sin objetivo definido</span>}
                            </p>
                          </div>
                        </div>

                        {/* Sección de observaciones/comentarios - Solo para En revisión u Observado */}
                        {(indicador.estado === 'En revisión' || indicador.estado === 'Observado') && indicador.observacion && (
                          <div 
                            className="mt-3 p-4 rounded-lg"
                            style={{
                              backgroundColor: indicador.estado === 'Observado' ? '#EA811810' : '#58267210',
                            }}
                            onClick={(e) => e.stopPropagation()}
                          >
                            <div className="flex items-start gap-3">
                              <div 
                                className="p-1.5 rounded-lg flex-shrink-0"
                                style={{ 
                                  backgroundColor: indicador.estado === 'Observado' ? '#EA8118' : '#582672' 
                                }}
                              >
                                {indicador.estado === 'Observado' ? (
                                  <AlertTriangle className="w-4 h-4 text-white" />
                                ) : (
                                  <Clock className="w-4 h-4 text-white" />
                                )}
                              </div>
                              <div className="flex-1">
                                <div className="flex items-center gap-2 mb-2">
                                  <p 
                                    className="text-sm"
                                    style={{ 
                                      fontWeight: 'bold',
                                      color: indicador.estado === 'Observado' ? '#EA8118' : '#582672'
                                    }}
                                  >
                                    {indicador.estado === 'Observado' ? 'Correcciones solicitadas' : 'Información de revisión'}
                                  </p>
                                  {indicador.fechaObservacion && (
                                    <>
                                      <span className="text-gray-400">•</span>
                                      <div className="flex items-center gap-1.5 text-xs text-gray-600">
                                        <Info className="w-3 h-3" />
                                        <span>{indicador.fechaObservacion}</span>
                                      </div>
                                    </>
                                  )}
                                </div>
                                <p className="text-sm text-gray-700 leading-relaxed">
                                  {indicador.observacion}
                                </p>
                              </div>
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            )}

            {indicadores.length === 10 && (
              <div className="mt-4 p-4 rounded-lg" style={{ backgroundColor: '#EA811815' }}>
                <div className="flex items-start gap-3">
                  <AlertCircle className="w-5 h-5 mt-0.5" style={{ color: '#EA8118' }} />
                  <div>
                    <p className="text-sm" style={{ color: '#EA8118', fontWeight: 'bold' }}>
                      Límite de indicadores alcanzado
                    </p>
                    <p className="text-sm text-gray-600 mt-1">
                      Has registrado el máximo de 10 indicadores permitidos para este programa presupuestario.
                    </p>
                  </div>
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}