import { useState, useEffect } from 'react';
import {
  ArrowLeft,
  FileText,
  CheckCircle2,
  Clock,
  ChevronDown,
  DollarSign,
  Building2,
  XCircle,
  Calendar,
  Info,
  Send,
  Upload,
  MessageSquare,
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { motion } from 'motion/react';
import {
  Alert,
  AlertDescription,
  AlertTitle,
} from './ui/alert';

interface AdminGastoDetailViewProps {
  dependencyId: string;
  dependencyName: string;
  onClose: () => void;
}

interface DesgloseCategoriaItem {
  id: string;
  nombre: string;
  aprobado: number;
  modificado: number;
  pagado: number;
}

interface ArchivoEvidencia {
  id: string;
  nombre: string;
  año: string;
  descripcion: string;
  fecha: string;
}

const categoriasPorTipo = {
  capitulos: [
    { id: 'cap-1000', nombre: 'Capítulo 1000 - Servicios Personales' },
    { id: 'cap-2000', nombre: 'Capítulo 2000 - Materiales y Suministros' },
    { id: 'cap-3000', nombre: 'Capítulo 3000 - Servicios Generales' },
    { id: 'cap-4000', nombre: 'Capítulo 4000 - Transferencias, Asignaciones, Subsidios' },
    { id: 'cap-5000', nombre: 'Capítulo 5000 - Bienes Muebles, Inmuebles' },
    { id: 'cap-6000', nombre: 'Capítulo 6000 - Inversión Pública' },
  ],
  proyectos: [
    { id: 'proy-01', nombre: 'Proyecto 01 - Infraestructura Educativa' },
    { id: 'proy-02', nombre: 'Proyecto 02 - Equipamiento Tecnológico' },
    { id: 'proy-03', nombre: 'Proyecto 03 - Capacitación Docente' },
    { id: 'proy-04', nombre: 'Proyecto 04 - Becas y Apoyos Estudiantiles' },
    { id: 'proy-05', nombre: 'Proyecto 05 - Mantenimiento de Instalaciones' },
  ],
};

export function AdminGastoDetailView({ dependencyId, dependencyName, onClose }: AdminGastoDetailViewProps) {
  // Información predefinida
  const añoFiscal = 2025;
  const nombreMesActual = 'Enero';
  
  // Generar datos de ejemplo basados en la dependencia
  const presupuestoAprobadoFijo = 285000000 + Math.random() * 100000000;
  const presupuestoModificadoTotal = presupuestoAprobadoFijo * (0.95 + Math.random() * 0.15);
  const presupuestoPagadoTotal = presupuestoModificadoTotal * (0.75 + Math.random() * 0.20);
  
  const [activeDesglose, setActiveDesglose] = useState<string>('');
  const [estadoRegistro] = useState<'borrador' | 'enviado' | 'validado' | 'rechazado'>('enviado');
  const [lastUpdate] = useState<string>(new Date().toLocaleDateString('es-MX'));

  // Generar datos de desglose de ejemplo
  const generarDatosDesglose = () => {
    const capitulos = categoriasPorTipo.capitulos.map(cat => {
      const aprobado = Math.random() * 50000000;
      const modificado = aprobado * (0.95 + Math.random() * 0.15);
      const pagado = modificado * (0.70 + Math.random() * 0.25);
      return {
        id: cat.id,
        nombre: cat.nombre,
        aprobado,
        modificado,
        pagado,
      };
    });

    const proyectos = categoriasPorTipo.proyectos.map(cat => {
      const aprobado = Math.random() * 30000000;
      const modificado = aprobado * (0.95 + Math.random() * 0.15);
      const pagado = modificado * (0.70 + Math.random() * 0.25);
      return {
        id: cat.id,
        nombre: cat.nombre,
        aprobado,
        modificado,
        pagado,
      };
    });

    return { capitulos, proyectos };
  };

  const [desglose] = useState<Record<string, DesgloseCategoriaItem[]>>(generarDatosDesglose());
  
  // Archivos de evidencia de ejemplo
  const [archivos] = useState<ArchivoEvidencia[]>([
    {
      id: '1',
      nombre: 'reporte_presupuestal_enero.pdf',
      año: añoFiscal.toString(),
      descripcion: 'Reporte mensual del ejercicio presupuestal',
      fecha: '15/01/2026',
    },
    {
      id: '2',
      nombre: 'comprobantes_pagos.xlsx',
      año: añoFiscal.toString(),
      descripcion: 'Detalle de comprobantes de pago',
      fecha: '20/01/2026',
    },
  ]);

  const [comentarios] = useState<string>('El presupuesto se ha ejercido conforme a lo programado. Se realizaron las adquisiciones planeadas para el primer mes del año fiscal.');

  const calcularAvance = (pagado: number, modificado: number) => {
    if (modificado === 0) return 0;
    return Math.min(((pagado / modificado) * 100), 999);
  };

  const validarExcedente = () => {
    return presupuestoPagadoTotal > presupuestoModificadoTotal;
  };

  const getEstadoBadge = () => {
    const estados = {
      borrador: { color: '#9E9E9E', icon: Clock, label: 'BORRADOR' },
      enviado: { color: '#1976D2', icon: Send, label: 'ENVIADO A CGPI' },
      validado: { color: '#2E7D32', icon: CheckCircle2, label: 'VALIDADO' },
      rechazado: { color: '#D32F2F', icon: XCircle, label: 'RECHAZADO' },
    };
    const estado = estados[estadoRegistro];
    const Icon = estado.icon;
    
    return (
      <Badge
        className="border-0 px-3 py-1"
        style={{ backgroundColor: `${estado.color}15`, color: estado.color }}
      >
        <Icon className="w-3 h-3 mr-1" />
        {estado.label}
      </Badge>
    );
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('es-MX', {
      style: 'currency',
      currency: 'MXN',
      minimumFractionDigits: 2,
    }).format(amount);
  };

  const contarCompletados = (items: DesgloseCategoriaItem[]) => {
    const completados = items.filter(item => 
      item.aprobado > 0 || item.modificado > 0 || item.pagado > 0
    ).length;
    const total = items.length;
    return { completados, total };
  };

  const getSemaforo = (porcentaje: number) => {
    if (porcentaje >= 75) {
      return { color: '#2E7D32', label: 'Óptimo' };
    } else if (porcentaje >= 50) {
      return { color: '#F57C00', label: 'Aceptable' };
    } else {
      return { color: '#D32F2F', label: 'Bajo' };
    }
  };

  const calcularTotalesPorTipo = (tipo: 'capitulos' | 'proyectos') => {
    const items = desglose[tipo];
    const totales = items.reduce((acc, item) => ({
      aprobado: acc.aprobado + item.aprobado,
      modificado: acc.modificado + item.modificado,
      pagado: acc.pagado + item.pagado,
    }), { aprobado: 0, modificado: 0, pagado: 0 });
    
    return totales;
  };

  return (
    <div className="container mx-auto px-6 py-8">
      {/* Encabezado del módulo */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="mb-8"
      >
        <Button
          variant="outline"
          onClick={onClose}
          className="mb-4"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Volver al listado
        </Button>
        <h1 className="text-3xl mb-2" style={{ color: '#582672', fontWeight: 'bold' }}>
          DETALLE DE INFORMACIÓN DE GASTO
        </h1>
        <div className="h-1 w-24 rounded-full" style={{ backgroundColor: '#582672' }} />
      </motion.div>

      {/* Información de contexto */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-6"
      >
        <Card className="bg-gradient-to-r from-purple-50 to-blue-50 border-0">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full flex items-center justify-center" style={{ backgroundColor: '#582672' }}>
                  <Building2 className="w-6 h-6 text-white" />
                </div>
                <div>
                  <p className="text-sm text-gray-600 mb-1">DEPENDENCIA</p>
                  <p className="text-xl" style={{ fontWeight: 'bold', color: '#582672' }}>
                    {dependencyName}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-8">
                <div className="text-center">
                  <div className="flex items-center gap-2 mb-1">
                    <Calendar className="w-4 h-4 text-gray-600" />
                    <p className="text-sm text-gray-600">AÑO FISCAL</p>
                  </div>
                  <p className="text-2xl" style={{ fontWeight: 'bold', color: '#1976D2' }}>
                    {añoFiscal}
                  </p>
                </div>

                <div className="h-12 w-px bg-gray-300" />

                <div className="text-center">
                  <div className="flex items-center gap-2 mb-1">
                    <Info className="w-4 h-4 text-gray-600" />
                    <p className="text-sm text-gray-600">MES ACTUAL</p>
                  </div>
                  <p className="text-2xl" style={{ fontWeight: 'bold', color: '#1976D2' }}>
                    {nombreMesActual}
                  </p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Presupuesto anual - Solo visualización */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="mb-6"
      >
        <Card className="border-2 border-blue-100">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="text-lg flex items-center gap-2" style={{ color: '#1976D2', fontWeight: 'bold' }}>
                  <DollarSign className="w-5 h-5" />
                  RESUMEN PRESUPUESTAL ANUAL
                </CardTitle>
                <p className="text-sm text-gray-600 mt-1">
                  Datos calculados según el desglose por capítulo y proyecto
                </p>
              </div>
              <Badge className="bg-blue-50 text-blue-700 border-blue-200">
                <Info className="w-3 h-3 mr-1" />
                SOLO LECTURA
              </Badge>
            </div>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <div className="bg-gray-50 p-4 rounded-lg border border-gray-200">
                <label className="text-sm mb-2 block text-gray-600">
                  PRESUPUESTO APROBADO
                </label>
                <p className="text-3xl mb-1" style={{ fontWeight: 'bold', color: '#374151' }}>
                  {formatCurrency(presupuestoAprobadoFijo)}
                </p>
                <p className="text-xs text-gray-500">Total anual</p>
              </div>

              <div className="bg-gray-50 p-4 rounded-lg border border-gray-200">
                <label className="text-sm mb-2 block text-gray-600">
                  PRESUPUESTO MODIFICADO
                </label>
                <p className="text-3xl mb-1" style={{ fontWeight: 'bold', color: '#374151' }}>
                  {formatCurrency(presupuestoModificadoTotal)}
                </p>
                <p className="text-xs text-gray-500">Total anual</p>
              </div>

              <div className={`p-4 rounded-lg border ${validarExcedente() ? 'bg-red-50 border-red-300' : 'bg-gray-50 border-gray-200'}`}>
                <label className={`text-sm mb-2 block ${validarExcedente() ? 'text-red-700' : 'text-gray-600'}`}>
                  PRESUPUESTO EJERCIDO
                </label>
                <p className="text-3xl mb-1" style={{ fontWeight: 'bold', color: validarExcedente() ? '#D32F2F' : '#374151' }}>
                  {formatCurrency(presupuestoPagadoTotal)}
                </p>
                <p className={`text-xs ${validarExcedente() ? 'text-red-600' : 'text-gray-500'}`}>
                  {validarExcedente() ? 'Excedente detectado' : 'Total anual'}
                </p>
              </div>

              <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-4 rounded-lg border-2 border-blue-200">
                <label className="text-sm mb-2 block text-blue-900">
                  % DE AVANCE
                </label>
                <p className="text-4xl mb-1" style={{ fontWeight: 'bold', color: '#1976D2' }}>
                  {calcularAvance(presupuestoPagadoTotal, presupuestoModificadoTotal).toFixed(1)}%
                </p>
                <p className="text-xs text-blue-700">Del presupuesto modificado</p>
              </div>
            </div>

            {validarExcedente() && (
              <Alert className="border-red-300 bg-red-50 mt-6">
                <AlertTitle className="text-red-800">EXCEDENTE PRESUPUESTAL DETECTADO</AlertTitle>
                <AlertDescription className="text-red-700">
                  El presupuesto ejercido ({formatCurrency(presupuestoPagadoTotal)}) es mayor que el modificado ({formatCurrency(presupuestoModificadoTotal)}).
                </AlertDescription>
              </Alert>
            )}
          </CardContent>
        </Card>
      </motion.div>

      {/* Desglose por categorías */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="mb-6"
      >
        <Card>
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2" style={{ color: '#582672', fontWeight: 'bold' }}>
              <FileText className="w-5 h-5" />
              DESGLOSE PRESUPUESTAL POR CATEGORÍA
            </CardTitle>
            <p className="text-sm text-gray-600">
              Detalle del gasto distribuido. La información considera meses anteriores del año en curso.
            </p>
          </CardHeader>
          <CardContent className="space-y-4">
            {/* Capítulos de gasto */}
            <div className="border rounded-lg overflow-hidden">
              <button
                onClick={() => setActiveDesglose(activeDesglose === 'capitulos' ? '' : 'capitulos')}
                className="w-full flex items-center justify-between p-4 bg-gray-50 hover:bg-gray-100 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <span style={{ fontWeight: 'bold', color: '#374151' }}>
                    CAPÍTULOS DE GASTO
                  </span>
                  <Badge
                    className="border-0"
                    style={{
                      backgroundColor: contarCompletados(desglose.capitulos).completados === contarCompletados(desglose.capitulos).total && contarCompletados(desglose.capitulos).total > 0
                        ? '#2E7D3215'
                        : '#1976D215',
                      color: contarCompletados(desglose.capitulos).completados === contarCompletados(desglose.capitulos).total && contarCompletados(desglose.capitulos).total > 0
                        ? '#2E7D32'
                        : '#1976D2',
                    }}
                  >
                    {contarCompletados(desglose.capitulos).completados} / {contarCompletados(desglose.capitulos).total} registrados
                  </Badge>
                </div>
                <motion.div
                  animate={{ rotate: activeDesglose === 'capitulos' ? 180 : 0 }}
                  transition={{ duration: 0.3, ease: 'easeInOut' }}
                >
                  <ChevronDown className="w-5 h-5 text-gray-600" />
                </motion.div>
              </button>
              
              {activeDesglose === 'capitulos' && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.3, ease: 'easeInOut' }}
                  className="p-4 bg-white"
                >
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead>
                        <tr className="border-b">
                          <th className="text-left py-3 px-4 text-sm" style={{ fontWeight: 'bold', color: '#374151' }}>
                            CONCEPTO
                          </th>
                          <th className="text-right py-3 px-4 text-sm" style={{ fontWeight: 'bold', color: '#374151' }}>
                            APROBADO
                          </th>
                          <th className="text-right py-3 px-4 text-sm" style={{ fontWeight: 'bold', color: '#374151' }}>
                            MODIFICADO
                          </th>
                          <th className="text-right py-3 px-4 text-sm" style={{ fontWeight: 'bold', color: '#374151' }}>
                            EJERCIDO
                          </th>
                          <th className="text-right py-3 px-4 text-sm" style={{ fontWeight: 'bold', color: '#374151' }}>
                            % AVANCE
                          </th>
                          <th className="text-center py-3 px-4 text-sm" style={{ fontWeight: 'bold', color: '#374151' }}>
                            ESTATUS
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        {desglose.capitulos.map((item) => {
                          const porcentaje = calcularAvance(item.pagado, item.modificado);
                          const semaforo = getSemaforo(porcentaje);
                          return (
                            <tr key={item.id} className="border-b hover:bg-gray-50">
                              <td className="py-3 px-4 text-sm">{item.nombre}</td>
                              <td className="py-3 px-4 text-right text-sm">
                                {formatCurrency(item.aprobado)}
                              </td>
                              <td className="py-3 px-4 text-right text-sm">
                                {formatCurrency(item.modificado)}
                              </td>
                              <td className="py-3 px-4 text-right text-sm">
                                {formatCurrency(item.pagado)}
                              </td>
                              <td className="py-3 px-4 text-right" style={{ fontWeight: 'bold', color: '#1976D2' }}>
                                {porcentaje.toFixed(1)}%
                              </td>
                              <td className="py-3 px-4 text-center">
                                <div className="flex items-center justify-center gap-2">
                                  <div 
                                    className="w-3 h-3 rounded-full" 
                                    style={{ backgroundColor: semaforo.color }}
                                  />
                                  <span className="text-xs" style={{ color: semaforo.color, fontWeight: 'bold' }}>
                                    {semaforo.label}
                                  </span>
                                </div>
                              </td>
                            </tr>
                          );
                        })}
                        {/* Fila de totales */}
                        {(() => {
                          const totales = calcularTotalesPorTipo('capitulos');
                          const porcentajeTotal = calcularAvance(totales.pagado, totales.modificado);
                          const semaforoTotal = getSemaforo(porcentajeTotal);
                          return (
                            <tr className="border-t-2 bg-blue-50" style={{ borderColor: '#1976D2' }}>
                              <td className="py-3 px-4 text-sm" style={{ fontWeight: 'bold', color: '#1976D2' }}>
                                TOTAL
                              </td>
                              <td className="py-3 px-4 text-right" style={{ fontWeight: 'bold', color: '#1976D2' }}>
                                {formatCurrency(totales.aprobado)}
                              </td>
                              <td className="py-3 px-4 text-right" style={{ fontWeight: 'bold', color: '#1976D2' }}>
                                {formatCurrency(totales.modificado)}
                              </td>
                              <td className="py-3 px-4 text-right" style={{ fontWeight: 'bold', color: '#1976D2' }}>
                                {formatCurrency(totales.pagado)}
                              </td>
                              <td className="py-3 px-4 text-right" style={{ fontWeight: 'bold', color: '#1976D2' }}>
                                {porcentajeTotal.toFixed(1)}%
                              </td>
                              <td className="py-3 px-4 text-center">
                                <div className="flex items-center justify-center gap-2">
                                  <div 
                                    className="w-3 h-3 rounded-full" 
                                    style={{ backgroundColor: semaforoTotal.color }}
                                  />
                                  <span className="text-xs" style={{ color: semaforoTotal.color, fontWeight: 'bold' }}>
                                    {semaforoTotal.label}
                                  </span>
                                </div>
                              </td>
                            </tr>
                          );
                        })()}
                      </tbody>
                    </table>
                  </div>
                </motion.div>
              )}
            </div>

            {/* Proyectos */}
            <div className="border rounded-lg overflow-hidden">
              <button
                onClick={() => setActiveDesglose(activeDesglose === 'proyectos' ? '' : 'proyectos')}
                className="w-full flex items-center justify-between p-4 bg-gray-50 hover:bg-gray-100 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <span style={{ fontWeight: 'bold', color: '#374151' }}>
                    PROYECTOS
                  </span>
                  <Badge
                    className="border-0"
                    style={{
                      backgroundColor: contarCompletados(desglose.proyectos).completados === contarCompletados(desglose.proyectos).total && contarCompletados(desglose.proyectos).total > 0
                        ? '#2E7D3215'
                        : '#1976D215',
                      color: contarCompletados(desglose.proyectos).completados === contarCompletados(desglose.proyectos).total && contarCompletados(desglose.proyectos).total > 0
                        ? '#2E7D32'
                        : '#1976D2',
                    }}
                  >
                    {contarCompletados(desglose.proyectos).completados} / {contarCompletados(desglose.proyectos).total} registrados
                  </Badge>
                </div>
                <motion.div
                  animate={{ rotate: activeDesglose === 'proyectos' ? 180 : 0 }}
                  transition={{ duration: 0.3, ease: 'easeInOut' }}
                >
                  <ChevronDown className="w-5 h-5 text-gray-600" />
                </motion.div>
              </button>
              
              {activeDesglose === 'proyectos' && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.3, ease: 'easeInOut' }}
                  className="p-4 bg-white"
                >
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead>
                        <tr className="border-b">
                          <th className="text-left py-3 px-4 text-sm" style={{ fontWeight: 'bold', color: '#374151' }}>
                            CONCEPTO
                          </th>
                          <th className="text-right py-3 px-4 text-sm" style={{ fontWeight: 'bold', color: '#374151' }}>
                            APROBADO
                          </th>
                          <th className="text-right py-3 px-4 text-sm" style={{ fontWeight: 'bold', color: '#374151' }}>
                            MODIFICADO
                          </th>
                          <th className="text-right py-3 px-4 text-sm" style={{ fontWeight: 'bold', color: '#374151' }}>
                            EJERCIDO
                          </th>
                          <th className="text-right py-3 px-4 text-sm" style={{ fontWeight: 'bold', color: '#374151' }}>
                            % AVANCE
                          </th>
                          <th className="text-center py-3 px-4 text-sm" style={{ fontWeight: 'bold', color: '#374151' }}>
                            ESTATUS
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        {desglose.proyectos.map((item) => {
                          const porcentaje = calcularAvance(item.pagado, item.modificado);
                          const semaforo = getSemaforo(porcentaje);
                          return (
                            <tr key={item.id} className="border-b hover:bg-gray-50">
                              <td className="py-3 px-4 text-sm">{item.nombre}</td>
                              <td className="py-3 px-4 text-right text-sm">
                                {formatCurrency(item.aprobado)}
                              </td>
                              <td className="py-3 px-4 text-right text-sm">
                                {formatCurrency(item.modificado)}
                              </td>
                              <td className="py-3 px-4 text-right text-sm">
                                {formatCurrency(item.pagado)}
                              </td>
                              <td className="py-3 px-4 text-right" style={{ fontWeight: 'bold', color: '#1976D2' }}>
                                {porcentaje.toFixed(1)}%
                              </td>
                              <td className="py-3 px-4 text-center">
                                <div className="flex items-center justify-center gap-2">
                                  <div 
                                    className="w-3 h-3 rounded-full" 
                                    style={{ backgroundColor: semaforo.color }}
                                  />
                                  <span className="text-xs" style={{ color: semaforo.color, fontWeight: 'bold' }}>
                                    {semaforo.label}
                                  </span>
                                </div>
                              </td>
                            </tr>
                          );
                        })}
                        {/* Fila de totales */}
                        {(() => {
                          const totales = calcularTotalesPorTipo('proyectos');
                          const porcentajeTotal = calcularAvance(totales.pagado, totales.modificado);
                          const semaforoTotal = getSemaforo(porcentajeTotal);
                          return (
                            <tr className="border-t-2 bg-blue-50" style={{ borderColor: '#1976D2' }}>
                              <td className="py-3 px-4 text-sm" style={{ fontWeight: 'bold', color: '#1976D2' }}>
                                TOTAL
                              </td>
                              <td className="py-3 px-4 text-right" style={{ fontWeight: 'bold', color: '#1976D2' }}>
                                {formatCurrency(totales.aprobado)}
                              </td>
                              <td className="py-3 px-4 text-right" style={{ fontWeight: 'bold', color: '#1976D2' }}>
                                {formatCurrency(totales.modificado)}
                              </td>
                              <td className="py-3 px-4 text-right" style={{ fontWeight: 'bold', color: '#1976D2' }}>
                                {formatCurrency(totales.pagado)}
                              </td>
                              <td className="py-3 px-4 text-right" style={{ fontWeight: 'bold', color: '#1976D2' }}>
                                {porcentajeTotal.toFixed(1)}%
                              </td>
                              <td className="py-3 px-4 text-center">
                                <div className="flex items-center justify-center gap-2">
                                  <div 
                                    className="w-3 h-3 rounded-full" 
                                    style={{ backgroundColor: semaforoTotal.color }}
                                  />
                                  <span className="text-xs" style={{ color: semaforoTotal.color, fontWeight: 'bold' }}>
                                    {semaforoTotal.label}
                                  </span>
                                </div>
                              </td>
                            </tr>
                          );
                        })()}
                      </tbody>
                    </table>
                  </div>
                </motion.div>
              )}
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Evidencia documental */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="mb-6"
      >
        <Card>
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2" style={{ color: '#582672', fontWeight: 'bold' }}>
              <Upload className="w-5 h-5" />
              EVIDENCIA DOCUMENTAL
            </CardTitle>
            <p className="text-sm text-gray-600 mt-1">
              Archivos de respaldo cargados por la dependencia
            </p>
          </CardHeader>
          <CardContent>
            {archivos.length === 0 ? (
              <div className="text-center py-12 bg-gray-50 rounded-lg border-2 border-dashed border-gray-300">
                <FileText className="w-12 h-12 mx-auto text-gray-400 mb-3" />
                <p className="text-gray-600">No hay archivos cargados</p>
              </div>
            ) : (
              <div className="space-y-3">
                {archivos.map((archivo) => (
                  <div key={archivo.id} className="flex items-center justify-between p-4 border rounded-lg bg-gray-50">
                    <div className="flex items-center gap-4 flex-1">
                      <FileText className="w-8 h-8 text-blue-600" />
                      <div className="flex-1 grid grid-cols-4 gap-4">
                        <div>
                          <p className="text-xs text-gray-500 mb-1">Nombre</p>
                          <p className="text-sm font-medium">{archivo.nombre}</p>
                        </div>
                        <div>
                          <p className="text-xs text-gray-500 mb-1">Año</p>
                          <p className="text-sm">{archivo.año}</p>
                        </div>
                        <div className="col-span-2">
                          <p className="text-xs text-gray-500 mb-1">Descripción</p>
                          <p className="text-sm">{archivo.descripcion}</p>
                        </div>
                      </div>
                    </div>
                    <div className="text-right ml-4">
                      <p className="text-xs text-gray-500">Fecha de carga</p>
                      <p className="text-sm">{archivo.fecha}</p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </motion.div>

      {/* Comentarios adicionales */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.35 }}
        className="mb-6"
      >
        <Card>
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2" style={{ color: '#582672', fontWeight: 'bold' }}>
              <MessageSquare className="w-5 h-5" />
              COMENTARIOS ADICIONALES
            </CardTitle>
            <p className="text-sm text-gray-600 mt-1">
              Observaciones registradas por la dependencia
            </p>
          </CardHeader>
          <CardContent>
            <div className="bg-gray-50 p-4 rounded-lg border border-gray-200">
              <p className="text-sm text-gray-700">
                {comentarios || 'No se han registrado comentarios adicionales.'}
              </p>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Footer de información */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
      >
        <Card className="border-2" style={{ borderColor: '#1976D2' }}>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div className="space-y-2">
                <div className="flex items-center gap-3">
                  <span className="text-sm text-gray-600">Estado del registro:</span>
                  {getEstadoBadge()}
                </div>
                <p className="text-xs text-gray-500">
                  Última actualización: {lastUpdate}
                </p>
              </div>

              <Button
                variant="outline"
                onClick={onClose}
              >
                <ArrowLeft className="w-4 h-4 mr-2" />
                VOLVER AL LISTADO
              </Button>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}
