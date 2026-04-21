import { X, ChevronLeft, ChevronRight, Download as DownloadIcon, DollarSign, FileText, CheckCircle2, BarChart3, AlertTriangle, Clock } from 'lucide-react';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Progress } from './ui/progress';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from './ui/table';
import { MultiSegmentProgress } from './MultiSegmentProgress';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';

interface Indicator {
  eje: string;
  aprobado: number;
  modificado: number;
  pagado: number;
}

interface ModuleScores {
  gasto: number;
  indicadores: number;
  normatividad: number;
}

interface Dependency {
  id: string;
  name: string;
  modules: ModuleScores;
}

interface ReportPreviewModalProps {
  isOpen: boolean;
  onClose: () => void;
  dependencia_nombre: string;
  presupuesto_aprobado: number;
  presupuesto_modificado: number;
  presupuesto_pagado: number;
  indicadores: Indicator[];
  fecha_actualizacion: string;
  modules?: ModuleScores;
  allDependencies?: Dependency[];
}

// ─── Paleta SIDERTLAX ────────────────────────────────────────────────────────
const COLOR = {
  primary:    '#691B32',   // Rojo institucional
  primaryBg:  '#691B3212', // Fondo tenue primario
  purple:     '#582672',   // Encabezados secundarios
  purpleBg:   '#58267212',
  success:    '#86B235',   // Cumplido / Pagado
  successBg:  '#86B23515',
  warning:    '#EA8118',   // En proceso / Modificado
  warningBg:  '#EA821815',
  error:      '#8D1E2F',   // En riesgo / Pendiente
  errorBg:    '#8D1E2F15',
  accent:     '#D0B788',   // Dorado / Aprobado (neutro-cálido)
  accentBg:   '#D0B78815',
  neutral600: '#4A4A4A',   // Texto neutro oscuro / ícono neutro
  neutral6Bg: '#4A4A4A15',
  neutral300: '#C4C4C4',   // Barras de meta (referencia)
  neutral200: '#DADADA',
  neutral100: '#EDEDED',
  neutral50:  '#F5F5F5',
} as const;
// ─────────────────────────────────────────────────────────────────────────────

export function ReportPreviewModal({
  isOpen,
  onClose,
  dependencia_nombre,
  presupuesto_aprobado,
  presupuesto_modificado,
  presupuesto_pagado,
  indicadores,
  fecha_actualizacion,
  modules = { gasto: 92.5, indicadores: 88.3, normatividad: 80.0 },
  allDependencies = [],
}: ReportPreviewModalProps) {
  const [currentPage, setCurrentPage] = useState(1);
  const totalPages = 5;
  const reportRef = useRef<HTMLDivElement>(null);

  if (!isOpen) return null;

  const ieg = presupuesto_modificado > 0 ? (presupuesto_pagado / presupuesto_modificado) * 100 : 0;

  const calculateAverage = () => {
    return (modules.gasto + modules.indicadores + modules.normatividad) / 3;
  };

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('es-MX', {
      style: 'currency',
      currency: 'MXN',
      minimumFractionDigits: 2,
    }).format(value);
  };

  const formatNumber = (value: number) => {
    return new Intl.NumberFormat('es-MX').format(value);
  };

  // Verde = excelente, naranja = satisfactorio, rojo = requiere atención
  const getStatusColor = (percentage: number) => {
    if (percentage >= 95) return COLOR.success;
    if (percentage >= 85) return COLOR.warning;
    return COLOR.error;
  };

  // Colores de módulos — distintos, todos del sistema de diseño
  const moduleColors = {
    gasto:        COLOR.primary,   // Maroon institucional
    indicadores:  COLOR.success,   // Verde (logro/desempeño)
    normatividad: COLOR.warning,   // Naranja (regulatorio)
  };

  const moduleLabels = {
    gasto: 'Gasto',
    indicadores: 'Indicadores',
    normatividad: 'Normatividad',
  };

  const getSegments = () => {
    const total = modules.gasto + modules.indicadores + modules.normatividad;
    return [
      { value: (modules.gasto / total) * 100, color: moduleColors.gasto },
      { value: (modules.indicadores / total) * 100, color: moduleColors.indicadores },
      { value: (modules.normatividad / total) * 100, color: moduleColors.normatividad },
    ];
  };

  const chartDataGasto = indicadores.slice(0, 6).map((ind) => ({
    name: ind.eje.length > 25 ? ind.eje.substring(0, 25) + '...' : ind.eje,
    Aprobado: ind.aprobado / 1000000,
    Modificado: ind.modificado / 1000000,
    Pagado: ind.pagado / 1000000,
  }));

  const indicadoresDesempeno = [
    {
      nombre: 'Cobertura de servicios educativos',
      unidad: 'Porcentaje',
      tipo: 'Estratégico',
      eje: 'PED - 1. EDUCACIÓN DE CALIDAD',
      meta: 95,
      avance: 87.5,
      cumplimiento: 92.1,
    },
    {
      nombre: 'Índice de satisfacción ciudadana',
      unidad: 'Puntos',
      tipo: 'Gestión',
      eje: 'ADM - 1. MEJORA DE LA GESTIÓN PÚBLICA',
      meta: 8.5,
      avance: 7.8,
      cumplimiento: 91.8,
    },
    {
      nombre: 'Reducción de tiempos de respuesta',
      unidad: 'Días',
      tipo: 'Gestión',
      eje: 'ADM - 2. EFICIENCIA ADMINISTRATIVA',
      meta: 15,
      avance: 18,
      cumplimiento: 83.3,
    },
    {
      nombre: 'Programas implementados',
      unidad: 'Número',
      tipo: 'Gestión',
      eje: 'PED - 2. DESARROLLO SOCIAL',
      meta: 25,
      avance: 22,
      cumplimiento: 88.0,
    },
    {
      nombre: 'Beneficiarios atendidos',
      unidad: 'Personas',
      tipo: 'Estratégico',
      eje: 'PED - 3. INCLUSIÓN SOCIAL',
      meta: 50000,
      avance: 45800,
      cumplimiento: 91.6,
    },
    {
      nombre: 'Infraestructura mejorada',
      unidad: 'Unidades',
      tipo: 'Gestión',
      eje: 'PED - 1. INFRAESTRUCTURA EDUCATIVA',
      meta: 120,
      avance: 135,
      cumplimiento: 112.5,
    },
  ];

  const total_indicadores = indicadoresDesempeno.length;
  const indicadores_cumplidos = indicadoresDesempeno.filter(ind => ind.cumplimiento >= 100).length;
  const indicadores_en_proceso = indicadoresDesempeno.filter(ind => ind.cumplimiento >= 67 && ind.cumplimiento < 100).length;
  const indicadores_en_riesgo = indicadoresDesempeno.filter(ind => ind.cumplimiento < 67).length;
  const icd_global = indicadoresDesempeno.reduce((sum, ind) => sum + ind.cumplimiento, 0) / indicadoresDesempeno.length;

  const chartDataIndicadores = indicadoresDesempeno.map(ind => ({
    name: ind.nombre.length > 30 ? ind.nombre.substring(0, 30) + '...' : ind.nombre,
    fullName: ind.nombre,
    Meta: 100,
    Avance: ind.cumplimiento > 100 ? 100 : ind.cumplimiento,
  }));

  const documentos = [
    { nombre: 'Ley Orgánica', estatus: 'Validado', fechaActualizacion: '15/03/2025' },
    { nombre: 'Organigrama Institucional', estatus: 'Validado', fechaActualizacion: '10/02/2025' },
    { nombre: 'Reglamento Interior', estatus: 'En revisión', fechaActualizacion: '05/04/2025' },
    { nombre: 'Manual de Organización', estatus: 'Validado', fechaActualizacion: '28/01/2025' },
    { nombre: 'Manual de Procedimientos', estatus: 'Pendiente', fechaActualizacion: 'No actualizado' },
  ];

  const validados = documentos.filter(d => d.estatus === 'Validado').length;
  const ian_global = (validados / documentos.length) * 100;

  const getEstatusColor = (estatus: string) => {
    switch (estatus) {
      case 'Validado':    return COLOR.success;
      case 'En revisión': return COLOR.warning;
      case 'Pendiente':   return COLOR.error;
      default:            return COLOR.neutral600;
    }
  };

  const nextPage = () => {
    if (currentPage < totalPages) setCurrentPage(currentPage + 1);
  };

  const prevPage = () => {
    if (currentPage > 1) setCurrentPage(currentPage - 1);
  };

  const downloadPDF = async () => {
    const pdf = new jsPDF('p', 'mm', 'a4');
    const pdfWidth = pdf.internal.pageSize.getWidth();
    const originalPage = currentPage;

    try {
      for (let page = 1; page <= totalPages; page++) {
        setCurrentPage(page);
        await new Promise(resolve => setTimeout(resolve, 500));

        if (reportRef.current) {
          const canvas = await html2canvas(reportRef.current, {
            scale: 2,
            useCORS: true,
            logging: false,
            backgroundColor: '#ffffff',
          });

          const imgData = canvas.toDataURL('image/png');
          const imgProps = pdf.getImageProperties(imgData);
          const imgHeight = (imgProps.height * pdfWidth) / imgProps.width;

          if (page > 1) pdf.addPage();
          pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, imgHeight);
        }
      }

      pdf.save(`Reporte_SIDERTLAX_${dependencia_nombre.replace(/\s+/g, '_')}.pdf`);
    } catch (error) {
      console.error('Error al generar el PDF:', error);
    } finally {
      setCurrentPage(originalPage);
    }
  };

  const calculateRanking = (type: 'global' | 'gasto' | 'indicadores' | 'normatividad') => {
    if (!allDependencies || allDependencies.length === 0) return null;

    const rankingData = allDependencies.map(dep => {
      let score = 0;
      if (type === 'global') {
        score = (dep.modules.gasto + dep.modules.indicadores + dep.modules.normatividad) / 3;
      } else if (type === 'gasto') {
        score = dep.modules.gasto;
      } else if (type === 'indicadores') {
        score = dep.modules.indicadores;
      } else if (type === 'normatividad') {
        score = dep.modules.normatividad;
      }
      return { name: dep.name, score };
    });

    rankingData.sort((a, b) => b.score - a.score);

    const currentPosition = rankingData.findIndex(dep => dep.name === dependencia_nombre) + 1;
    const top3 = rankingData.slice(0, 3);
    const bottom3 = rankingData.slice(-3).reverse();

    return { rankingData, currentPosition, top3, bottom3, total: rankingData.length };
  };

  const RankingTable = ({ type, title }: { type: 'global' | 'gasto' | 'indicadores' | 'normatividad', title: string }) => {
    const ranking = calculateRanking(type);
    if (!ranking) return null;

    const { currentPosition, top3, bottom3, total } = ranking;
    const currentDep = ranking.rankingData.find(dep => dep.name === dependencia_nombre);

    // Colores de medallas — convencionales, tonos cálidos neutros
    const medalColor = (idx: number) => ({
      0: { bg: '#C9A02015', text: '#C9A020' }, // oro apagado
      1: { bg: '#8A8A8A15', text: '#8A8A8A' }, // plata neutra
      2: { bg: '#9C6A2815', text: '#9C6A28' }, // bronce
    }[idx] ?? { bg: COLOR.neutral6Bg, text: COLOR.neutral600 });

    return (
      <div className="border rounded-lg p-4" style={{ backgroundColor: COLOR.neutral50 }}>
        <h3 className="text-sm font-bold mb-3" style={{ color: COLOR.purple }}>
          {title}
        </h3>
        <div className="bg-white rounded-lg overflow-hidden border">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="text-[10px] w-[15%] text-center">Posición</TableHead>
                <TableHead className="text-[10px] w-[60%]">Dependencia</TableHead>
                <TableHead className="text-[10px] w-[25%] text-center">Calificación</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {/* Top 3 */}
              {top3.map((dep, idx) => {
                const isCurrentDep = dep.name === dependencia_nombre;
                const medal = medalColor(idx);
                return (
                  <TableRow
                    key={`top-${idx}`}
                    style={isCurrentDep ? { backgroundColor: COLOR.primaryBg } : {}}
                  >
                    <TableCell className="text-[9px] text-center font-bold">
                      <Badge
                        className="text-[9px] px-2 py-0.5 border-0"
                        style={{ backgroundColor: medal.bg, color: medal.text, fontWeight: 'bold' }}
                      >
                        #{idx + 1}
                      </Badge>
                    </TableCell>
                    <TableCell className={`text-[9px] ${isCurrentDep ? 'font-bold' : ''}`}>
                      {dep.name.length > 50 ? dep.name.substring(0, 50) + '...' : dep.name}
                      {isCurrentDep && (
                        <span className="ml-2" style={{ color: COLOR.primary }}>(Esta dependencia)</span>
                      )}
                    </TableCell>
                    <TableCell className="text-[9px] text-center">
                      <Badge
                        className="text-[9px] px-2 py-0.5 border-0"
                        style={{
                          backgroundColor: `${getStatusColor(dep.score)}15`,
                          color: getStatusColor(dep.score),
                          fontWeight: 'bold',
                        }}
                      >
                        {dep.score.toFixed(1)}%
                      </Badge>
                    </TableCell>
                  </TableRow>
                );
              })}

              {/* Dependencia actual fuera del top/bottom 3 */}
              {currentPosition > 3 && currentPosition <= total - 3 && currentDep && (
                <>
                  <TableRow>
                    <TableCell colSpan={3} className="text-center text-[9px] py-1" style={{ color: COLOR.neutral300 }}>
                      ...
                    </TableCell>
                  </TableRow>
                  <TableRow style={{ backgroundColor: COLOR.primaryBg }}>
                    <TableCell className="text-[9px] text-center font-bold">
                      <Badge
                        className="text-[9px] px-2 py-0.5 border-0"
                        style={{ backgroundColor: COLOR.primaryBg, color: COLOR.primary, fontWeight: 'bold' }}
                      >
                        #{currentPosition}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-[9px] font-bold">
                      {currentDep.name.length > 50 ? currentDep.name.substring(0, 50) + '...' : currentDep.name}
                      <span className="ml-2" style={{ color: COLOR.primary }}>(Esta dependencia)</span>
                    </TableCell>
                    <TableCell className="text-[9px] text-center">
                      <Badge
                        className="text-[9px] px-2 py-0.5 border-0"
                        style={{
                          backgroundColor: `${getStatusColor(currentDep.score)}15`,
                          color: getStatusColor(currentDep.score),
                          fontWeight: 'bold',
                        }}
                      >
                        {currentDep.score.toFixed(1)}%
                      </Badge>
                    </TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell colSpan={3} className="text-center text-[9px] py-1" style={{ color: COLOR.neutral300 }}>
                      ...
                    </TableCell>
                  </TableRow>
                </>
              )}

              {/* Bottom 3 */}
              {bottom3.map((dep, idx) => {
                const isCurrentDep = dep.name === dependencia_nombre;
                const position = total - 2 + idx;
                return (
                  <TableRow
                    key={`bottom-${idx}`}
                    style={isCurrentDep ? { backgroundColor: COLOR.primaryBg } : {}}
                  >
                    <TableCell className="text-[9px] text-center font-bold">
                      <Badge
                        className="text-[9px] px-2 py-0.5 border-0"
                        style={{ backgroundColor: COLOR.neutral6Bg, color: COLOR.neutral600, fontWeight: 'bold' }}
                      >
                        #{position}
                      </Badge>
                    </TableCell>
                    <TableCell className={`text-[9px] ${isCurrentDep ? 'font-bold' : ''}`}>
                      {dep.name.length > 50 ? dep.name.substring(0, 50) + '...' : dep.name}
                      {isCurrentDep && (
                        <span className="ml-2" style={{ color: COLOR.primary }}>(Esta dependencia)</span>
                      )}
                    </TableCell>
                    <TableCell className="text-[9px] text-center">
                      <Badge
                        className="text-[9px] px-2 py-0.5 border-0"
                        style={{
                          backgroundColor: `${getStatusColor(dep.score)}15`,
                          color: getStatusColor(dep.score),
                          fontWeight: 'bold',
                        }}
                      >
                        {dep.score.toFixed(1)}%
                      </Badge>
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </div>
        <p className="text-[9px] mt-2 text-center" style={{ color: COLOR.neutral600 }}>
          Posición {currentPosition} de {total} dependencias
        </p>
      </div>
    );
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50" onClick={onClose}>
      <div
        className="relative bg-white rounded-lg shadow-2xl w-[95vw] h-[95vh] max-w-7xl flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header del modal */}
        <div className="flex items-center justify-between p-4 border-b" style={{ backgroundColor: COLOR.primary }}>
          <div className="flex items-center gap-4">
            <h2 className="text-xl font-bold text-white">Vista Previa del Reporte</h2>
            <span className="text-sm text-white/80">{dependencia_nombre}</span>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="sm" className="text-white hover:bg-white/20" onClick={downloadPDF}>
              <DownloadIcon className="w-4 h-4 mr-2" />
              Descargar PDF
            </Button>
            <Button variant="ghost" size="icon" className="text-white hover:bg-white/20" onClick={onClose}>
              <X className="w-5 h-5" />
            </Button>
          </div>
        </div>

        {/* Contenedor de vista previa */}
        <div className="flex-1 overflow-auto p-8" style={{ backgroundColor: COLOR.neutral100 }}>
          <div className="max-w-[210mm] mx-auto">
            <AnimatePresence mode="wait">
              <motion.div
                ref={reportRef}
                key={currentPage}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.2 }}
                className="bg-white shadow-lg"
                style={{ width: '210mm', minHeight: '297mm', padding: '20mm' }}
              >
                {/* Encabezado de página */}
                <div className="mb-6 pb-4 border-b-2" style={{ borderColor: COLOR.primary }}>
                  <div className="flex items-start justify-between">
                    <div>
                      <h1 className="text-2xl font-bold mb-1" style={{ color: COLOR.primary }}>
                        {dependencia_nombre}
                      </h1>
                      <p className="text-sm text-gray-600">
                        Sistema de Información del Desempeño para Resultados del Estado de Tlaxcala
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-xs text-gray-500">Fecha de generación:</p>
                      <p className="text-sm font-semibold">{fecha_actualizacion}</p>
                    </div>
                  </div>
                </div>

                {/* ── PÁGINA 1: Resumen General ────────────────────────────── */}
                {currentPage === 1 && (
                  <div className="space-y-8">
                    <div className="text-center mb-8">
                      <h2 className="text-3xl font-bold mb-2" style={{ color: COLOR.purple }}>
                        Resumen General de Evaluación
                      </h2>
                      <p className="text-gray-600">Evaluación Global de Desempeño</p>
                    </div>

                    {/* Calificación global */}
                    <div className="flex justify-center mb-8">
                      <div className="text-center">
                        <p className="text-sm text-gray-600 mb-2">Calificación Global</p>
                        <div className="text-7xl font-bold mb-2" style={{ color: COLOR.purple }}>
                          {calculateAverage().toFixed(1)}%
                        </div>
                        <Badge
                          className="text-base px-6 py-2 border-0"
                          style={{
                            backgroundColor: `${getStatusColor(calculateAverage())}15`,
                            color: getStatusColor(calculateAverage()),
                            fontWeight: 'bold',
                          }}
                        >
                          {calculateAverage() >= 95 ? 'Excelente' : calculateAverage() >= 85 ? 'Satisfactorio' : 'Requiere Atención'}
                        </Badge>
                      </div>
                    </div>

                    {/* Barra multi-segmento */}
                    <div className="mb-8">
                      <p className="text-sm text-gray-600 mb-3 text-center">Distribución por Módulo Evaluable</p>
                      <MultiSegmentProgress segments={getSegments()} height="24px" delay={0} />
                    </div>

                    {/* Tarjetas de módulos */}
                    <div className="grid grid-cols-3 gap-6 mb-8">
                      {(Object.keys(moduleColors) as (keyof typeof moduleColors)[]).map((key) => {
                        const Icon = key === 'gasto' ? DollarSign : key === 'indicadores' ? BarChart3 : FileText;
                        return (
                          <div
                            key={key}
                            className="rounded-lg p-6 text-center"
                            style={{ backgroundColor: COLOR.neutral100 }}
                          >
                            <div
                              className="w-16 h-16 rounded-full mx-auto mb-3 flex items-center justify-center"
                              style={{ backgroundColor: COLOR.neutral200 }}
                            >
                              <Icon className="w-8 h-8" style={{ color: COLOR.neutral600 }} />
                            </div>
                            <p className="text-sm text-gray-600 mb-2">{moduleLabels[key]}</p>
                            <p className="text-4xl font-bold" style={{ color: COLOR.neutral600 }}>
                              {modules[key].toFixed(1)}%
                            </p>
                          </div>
                        );
                      })}
                    </div>

                    {/* Leyenda */}
                    <div className="border rounded-lg p-4" style={{ backgroundColor: COLOR.neutral50 }}>
                      <p className="text-xs font-bold text-gray-700 mb-3">MÓDULOS EVALUABLES:</p>
                      <div className="space-y-2">
                        <div className="flex items-center gap-3">
                          <div className="w-4 h-4 rounded" style={{ backgroundColor: moduleColors.gasto }} />
                          <span className="text-xs text-gray-700"><strong>Gasto:</strong> Indicador de Ejercicio del Gasto (IEG)</span>
                        </div>
                        <div className="flex items-center gap-3">
                          <div className="w-4 h-4 rounded" style={{ backgroundColor: moduleColors.indicadores }} />
                          <span className="text-xs text-gray-700"><strong>Indicadores:</strong> Indicador de Cumplimiento de Desempeño (ICD)</span>
                        </div>
                        <div className="flex items-center gap-3">
                          <div className="w-4 h-4 rounded" style={{ backgroundColor: moduleColors.normatividad }} />
                          <span className="text-xs text-gray-700"><strong>Normatividad:</strong> Indicador de Actualización Normativa (IAN)</span>
                        </div>
                      </div>
                    </div>

                    {/* Ranking global */}
                    <RankingTable type="global" title="Ranking Estatal — Evaluación Global" />

                    {/* Nota informativa */}
                    <div className="border-l-4 p-4 mt-6" style={{ borderColor: COLOR.primary, backgroundColor: COLOR.neutral50 }}>
                      <p className="text-xs text-gray-700">
                        <strong>Nota:</strong> Este reporte refleja el desempeño global de la dependencia en los módulos evaluables
                        del Sistema de Información del Desempeño para Resultados del Estado de Tlaxcala (SIDERTLAX).
                      </p>
                    </div>
                  </div>
                )}

                {/* ── PÁGINA 2: Módulo de Gasto ────────────────────────────── */}
                {currentPage === 2 && (
                  <div className="space-y-6">
                    <h2 className="text-xl font-bold mb-4" style={{ color: COLOR.purple }}>
                      Módulo de Gasto
                    </h2>

                    {/* Indicador IEG */}
                    <div className="border rounded-lg p-4 mb-4">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-lg font-bold mb-1" style={{ color: COLOR.purple }}>
                            Indicador de Ejercicio del Gasto (IEG)
                          </p>
                          <p className="text-xs text-gray-500">
                            (Presupuesto Pagado / Presupuesto Modificado) × 100
                          </p>
                        </div>
                        <Badge
                          className="text-base px-4 py-2 border-0"
                          style={{
                            backgroundColor: `${getStatusColor(ieg)}15`,
                            color: getStatusColor(ieg),
                            fontWeight: 'bold',
                          }}
                        >
                          {ieg.toFixed(1)}%
                        </Badge>
                      </div>
                    </div>

                    {/* Tarjetas de presupuesto */}
                    <div className="grid grid-cols-3 gap-4 mb-6">
                      {/* Aprobado — neutro oscuro (línea base) */}
                      <div className="border rounded-lg p-4">
                        <div className="flex items-start justify-between mb-2">
                          <div className="w-10 h-10 rounded-lg flex items-center justify-center" style={{ backgroundColor: COLOR.neutral6Bg }}>
                            <DollarSign className="w-5 h-5" style={{ color: COLOR.neutral600 }} />
                          </div>
                        </div>
                        <p className="text-xs text-gray-600 mb-1">Presupuesto Aprobado</p>
                        <p className="text-base font-bold text-gray-900">{formatCurrency(presupuesto_aprobado)}</p>
                      </div>
                      {/* Modificado — dorado/acento (ajuste) */}
                      <div className="border rounded-lg p-4">
                        <div className="flex items-start justify-between mb-2">
                          <div className="w-10 h-10 rounded-lg flex items-center justify-center" style={{ backgroundColor: COLOR.accentBg }}>
                            <FileText className="w-5 h-5" style={{ color: COLOR.accent }} />
                          </div>
                        </div>
                        <p className="text-xs text-gray-600 mb-1">Presupuesto Modificado</p>
                        <p className="text-base font-bold text-gray-900">{formatCurrency(presupuesto_modificado)}</p>
                      </div>
                      {/* Pagado — verde éxito */}
                      <div className="border rounded-lg p-4">
                        <div className="flex items-start justify-between mb-2">
                          <div className="w-10 h-10 rounded-lg flex items-center justify-center" style={{ backgroundColor: COLOR.successBg }}>
                            <CheckCircle2 className="w-5 h-5" style={{ color: COLOR.success }} />
                          </div>
                        </div>
                        <p className="text-xs text-gray-600 mb-1">Presupuesto Pagado</p>
                        <p className="text-base font-bold text-gray-900">{formatCurrency(presupuesto_pagado)}</p>
                      </div>
                    </div>

                    {/* Gráfica de gasto */}
                    <div className="border rounded-lg p-4">
                      <h3 className="text-base font-bold mb-3" style={{ color: COLOR.purple }}>
                        Desempeño Presupuestal por Programa
                      </h3>
                      <ResponsiveContainer width="100%" height={320}>
                        <BarChart data={chartDataGasto}>
                          <CartesianGrid strokeDasharray="3 3" stroke={COLOR.neutral200} />
                          <XAxis dataKey="name" tick={{ fontSize: 9 }} angle={-15} textAnchor="end" height={90} />
                          <YAxis tick={{ fontSize: 10 }} />
                          <Tooltip
                            contentStyle={{
                              backgroundColor: 'white',
                              border: `1px solid ${COLOR.neutral200}`,
                              borderRadius: '4px',
                              fontSize: '10px',
                            }}
                            formatter={(value: any) => `$${value.toFixed(2)}M`}
                          />
                          <Legend wrapperStyle={{ fontSize: '10px' }} />
                          {/* Aprobado: neutro base | Modificado: acento dorado | Pagado: verde éxito */}
                          <Bar dataKey="Aprobado"   fill={COLOR.neutral600} radius={[4, 4, 0, 0]} isAnimationActive={false} />
                          <Bar dataKey="Modificado" fill={COLOR.accent}    radius={[4, 4, 0, 0]} isAnimationActive={false} />
                          <Bar dataKey="Pagado"     fill={COLOR.success}   radius={[4, 4, 0, 0]} isAnimationActive={false} />
                        </BarChart>
                      </ResponsiveContainer>
                    </div>

                    {/* Ranking de Gasto */}
                    <RankingTable type="gasto" title="Ranking Estatal — Módulo de Gasto (IEG)" />
                  </div>
                )}

                {/* ── PÁGINA 3: Indicadores – Resumen y Gráfica ───────────── */}
                {currentPage === 3 && (
                  <div className="space-y-6">
                    <h2 className="text-xl font-bold mb-4" style={{ color: COLOR.purple }}>
                      Módulo de Indicadores de Desempeño
                    </h2>

                    {/* Indicador ICD */}
                    <div className="border rounded-lg p-4 mb-4">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-lg font-bold mb-1" style={{ color: COLOR.purple }}>
                            Indicador de Cumplimiento de Desempeño (ICD)
                          </p>
                          <p className="text-xs text-gray-500">Promedio general del cumplimiento de metas MIR</p>
                        </div>
                        <Badge
                          className="text-base px-4 py-2 border-0"
                          style={{
                            backgroundColor: `${getStatusColor(icd_global)}15`,
                            color: getStatusColor(icd_global),
                            fontWeight: 'bold',
                          }}
                        >
                          {icd_global.toFixed(1)}%
                        </Badge>
                      </div>
                    </div>

                    {/* Tarjetas resumen de indicadores */}
                    <div className="mb-6">
                      <h3 className="text-base font-bold mb-3" style={{ color: COLOR.purple }}>
                        Resumen de Indicadores
                      </h3>
                      <div className="grid grid-cols-4 gap-4">
                        {/* Programados — neutro */}
                        <div className="border rounded-lg p-4">
                          <div className="flex items-start justify-between mb-2">
                            <div className="w-10 h-10 rounded-lg flex items-center justify-center" style={{ backgroundColor: COLOR.neutral6Bg }}>
                              <BarChart3 className="w-5 h-5" style={{ color: COLOR.neutral600 }} />
                            </div>
                          </div>
                          <p className="text-xs text-gray-600 mb-1">Programados</p>
                          <p className="text-2xl font-bold text-gray-900">{total_indicadores}</p>
                        </div>
                        {/* Cumplidos — verde */}
                        <div className="border rounded-lg p-4">
                          <div className="flex items-start justify-between mb-2">
                            <div className="w-10 h-10 rounded-lg flex items-center justify-center" style={{ backgroundColor: COLOR.successBg }}>
                              <CheckCircle2 className="w-5 h-5" style={{ color: COLOR.success }} />
                            </div>
                          </div>
                          <p className="text-xs text-gray-600 mb-1">Cumplidos</p>
                          <p className="text-2xl font-bold" style={{ color: COLOR.success }}>{indicadores_cumplidos}</p>
                        </div>
                        {/* En Proceso — naranja */}
                        <div className="border rounded-lg p-4">
                          <div className="flex items-start justify-between mb-2">
                            <div className="w-10 h-10 rounded-lg flex items-center justify-center" style={{ backgroundColor: COLOR.warningBg }}>
                              <Clock className="w-5 h-5" style={{ color: COLOR.warning }} />
                            </div>
                          </div>
                          <p className="text-xs text-gray-600 mb-1">En Proceso</p>
                          <p className="text-2xl font-bold" style={{ color: COLOR.warning }}>{indicadores_en_proceso}</p>
                        </div>
                        {/* En Riesgo — rojo */}
                        <div className="border rounded-lg p-4">
                          <div className="flex items-start justify-between mb-2">
                            <div className="w-10 h-10 rounded-lg flex items-center justify-center" style={{ backgroundColor: COLOR.errorBg }}>
                              <AlertTriangle className="w-5 h-5" style={{ color: COLOR.error }} />
                            </div>
                          </div>
                          <p className="text-xs text-gray-600 mb-1">En Riesgo</p>
                          <p className="text-2xl font-bold" style={{ color: COLOR.error }}>{indicadores_en_riesgo}</p>
                        </div>
                      </div>
                    </div>

                    {/* Gráfica de indicadores */}
                    <div className="border rounded-lg p-4">
                      <h3 className="text-base font-bold mb-3" style={{ color: COLOR.purple }}>
                        Avance por Indicador
                      </h3>
                      <ResponsiveContainer width="100%" height={320}>
                        <BarChart data={chartDataIndicadores} layout="vertical" margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
                          <CartesianGrid strokeDasharray="3 3" stroke={COLOR.neutral200} />
                          <XAxis type="number" domain={[0, 100]} tick={{ fontSize: 9 }} />
                          <YAxis type="category" dataKey="name" width={200} tick={{ fontSize: 9 }} />
                          <Tooltip
                            contentStyle={{
                              backgroundColor: 'white',
                              border: `1px solid ${COLOR.neutral200}`,
                              borderRadius: '4px',
                              fontSize: '10px',
                            }}
                          />
                          <Legend wrapperStyle={{ fontSize: '10px' }} />
                          {/* Meta: gris neutro (referencia) | Avance: verde (logro) */}
                          <Bar dataKey="Meta"   fill={COLOR.neutral300} radius={[0, 4, 4, 0]} barSize={10} name="Meta (100%)" isAnimationActive={false} />
                          <Bar dataKey="Avance" fill={COLOR.success}    radius={[0, 4, 4, 0]} barSize={10} name="Avance Real"  isAnimationActive={false} />
                        </BarChart>
                      </ResponsiveContainer>
                    </div>

                    {/* Ranking de Indicadores */}
                    <RankingTable type="indicadores" title="Ranking Estatal — Módulo de Indicadores (ICD)" />
                  </div>
                )}

                {/* ── PÁGINA 4: Indicadores – Detalle ─────────────────────── */}
                {currentPage === 4 && (
                  <div className="space-y-6">
                    <h2 className="text-xl font-bold mb-4" style={{ color: COLOR.purple }}>
                      Detalle de Indicadores
                    </h2>

                    <div className="border rounded-lg overflow-hidden">
                      <Table>
                        <TableHeader>
                          <TableRow>
                            <TableHead className="text-[10px] w-[28%]">Indicador</TableHead>
                            <TableHead className="text-[10px] w-[24%]">Eje MIR</TableHead>
                            <TableHead className="text-[10px] text-center w-[12%]">Unidad</TableHead>
                            <TableHead className="text-[10px] text-right w-[12%]">Meta</TableHead>
                            <TableHead className="text-[10px] text-right w-[12%]">Avance</TableHead>
                            <TableHead className="text-[10px] text-center w-[12%]">% Cumpl.</TableHead>
                          </TableRow>
                        </TableHeader>
                        <TableBody>
                          {indicadoresDesempeno.map((ind, index) => (
                            <TableRow key={index}>
                              <TableCell className="text-[9px] font-medium leading-tight py-2">{ind.nombre}</TableCell>
                              <TableCell className="text-[9px] text-gray-600 leading-tight py-2">{ind.eje}</TableCell>
                              <TableCell className="text-[9px] text-center py-2">{ind.unidad}</TableCell>
                              <TableCell className="text-[9px] text-right py-2">{formatNumber(ind.meta)}</TableCell>
                              <TableCell className="text-[9px] text-right py-2">{formatNumber(ind.avance)}</TableCell>
                              <TableCell className="text-[9px] text-center py-2">
                                <Badge
                                  className="text-[9px] px-2 py-0.5 border-0"
                                  style={{
                                    backgroundColor: `${getStatusColor(ind.cumplimiento)}15`,
                                    color: getStatusColor(ind.cumplimiento),
                                    fontWeight: 'bold',
                                  }}
                                >
                                  {ind.cumplimiento.toFixed(1)}%
                                </Badge>
                              </TableCell>
                            </TableRow>
                          ))}
                        </TableBody>
                      </Table>
                    </div>

                    {/* Criterios de evaluación */}
                    <div className="border-l-4 p-4 mt-6" style={{ borderColor: COLOR.primary, backgroundColor: COLOR.neutral50 }}>
                      <p className="text-xs text-gray-700 mb-2"><strong>Criterios de evaluación:</strong></p>
                      <ul className="text-xs text-gray-700 space-y-1 ml-4">
                        <li>• <strong style={{ color: COLOR.success }}>Cumplido:</strong> Indicadores con cumplimiento ≥ 100%</li>
                        <li>• <strong style={{ color: COLOR.warning }}>En Proceso:</strong> Indicadores con cumplimiento entre 67% y 99%</li>
                        <li>• <strong style={{ color: COLOR.error }}>En Riesgo:</strong> Indicadores con cumplimiento {'<'} 67%</li>
                      </ul>
                    </div>
                  </div>
                )}

                {/* ── PÁGINA 5: Módulo de Normatividad ────────────────────── */}
                {currentPage === 5 && (
                  <div className="space-y-6">
                    <h2 className="text-xl font-bold mb-4" style={{ color: COLOR.purple }}>
                      Módulo de Normatividad
                    </h2>

                    {/* Indicador IAN */}
                    <div className="border rounded-lg p-4 mb-4">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-lg font-bold mb-1" style={{ color: COLOR.purple }}>
                            Indicador de Actualización Normativa (IAN)
                          </p>
                          <p className="text-xs text-gray-500">
                            (Documentos Validados / Total de Documentos) × 100
                          </p>
                        </div>
                        <Badge
                          className="text-base px-4 py-2 border-0"
                          style={{
                            backgroundColor: `${getStatusColor(ian_global)}15`,
                            color: getStatusColor(ian_global),
                            fontWeight: 'bold',
                          }}
                        >
                          {ian_global.toFixed(1)}%
                        </Badge>
                      </div>
                    </div>

                    {/* Resumen de documentos */}
                    <div className="grid grid-cols-3 gap-4 mb-6">
                      <div className="border rounded-lg p-4 text-center">
                        <p className="text-2xl font-bold" style={{ color: COLOR.success }}>
                          {documentos.filter(d => d.estatus === 'Validado').length}
                        </p>
                        <p className="text-xs text-gray-600 mt-1">Validados</p>
                      </div>
                      <div className="border rounded-lg p-4 text-center">
                        <p className="text-2xl font-bold" style={{ color: COLOR.warning }}>
                          {documentos.filter(d => d.estatus === 'En revisión').length}
                        </p>
                        <p className="text-xs text-gray-600 mt-1">En Revisión</p>
                      </div>
                      <div className="border rounded-lg p-4 text-center">
                        <p className="text-2xl font-bold" style={{ color: COLOR.error }}>
                          {documentos.filter(d => d.estatus === 'Pendiente').length}
                        </p>
                        <p className="text-xs text-gray-600 mt-1">Pendientes</p>
                      </div>
                    </div>

                    {/* Tabla de documentos normativos */}
                    <div className="border rounded-lg overflow-hidden">
                      <Table>
                        <TableHeader>
                          <TableRow>
                            <TableHead className="text-xs">Documento</TableHead>
                            <TableHead className="text-xs text-center">Estatus</TableHead>
                            <TableHead className="text-xs text-center">Fecha Actualización</TableHead>
                          </TableRow>
                        </TableHeader>
                        <TableBody>
                          {documentos.map((doc, index) => (
                            <TableRow key={index}>
                              <TableCell className="text-xs font-medium">{doc.nombre}</TableCell>
                              <TableCell className="text-xs text-center">
                                <Badge
                                  className="text-xs border-0"
                                  style={{
                                    backgroundColor: `${getEstatusColor(doc.estatus)}15`,
                                    color: getEstatusColor(doc.estatus),
                                    fontWeight: 'bold',
                                  }}
                                >
                                  {doc.estatus}
                                </Badge>
                              </TableCell>
                              <TableCell className="text-xs text-center">{doc.fechaActualizacion}</TableCell>
                            </TableRow>
                          ))}
                        </TableBody>
                      </Table>
                    </div>

                    {/* Ranking de Normatividad */}
                    <RankingTable type="normatividad" title="Ranking Estatal — Módulo de Normatividad (IAN)" />

                    {/* Nota informativa */}
                    <div className="border-l-4 p-4 mt-6" style={{ borderColor: COLOR.primary, backgroundColor: COLOR.neutral50 }}>
                      <p className="text-xs text-gray-700">
                        <strong>Nota:</strong> Los documentos normativos deben ser actualizados y validados periódicamente
                        para cumplir con los estándares de gestión pública del Estado de Tlaxcala.
                      </p>
                    </div>
                  </div>
                )}

                {/* Footer de página */}
                <div className="mt-auto pt-6 border-t text-xs text-gray-500 text-center">
                  <p>SIDERTLAX — Coordinación General de Planeación e Inversión (CGPI)</p>
                  <p className="mt-1">Página {currentPage} de {totalPages}</p>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Footer con controles de navegación */}
        <div className="flex items-center justify-between p-4 border-t bg-white">
          <div className="text-sm text-gray-600">Página {currentPage} de {totalPages}</div>
          <div className="flex gap-2">
            <Button variant="outline" size="sm" onClick={prevPage} disabled={currentPage === 1}>
              <ChevronLeft className="w-4 h-4 mr-1" />
              Anterior
            </Button>
            <Button variant="outline" size="sm" onClick={nextPage} disabled={currentPage === totalPages}>
              Siguiente
              <ChevronRight className="w-4 h-4 ml-1" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
