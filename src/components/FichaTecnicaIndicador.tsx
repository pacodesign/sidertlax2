import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Label } from './ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from './ui/select';
import { 
  Accordion, 
  AccordionContent, 
  AccordionItem, 
  AccordionTrigger 
} from './ui/accordion';
import { RadioGroup, RadioGroupItem } from './ui/radio-group';
import { motion } from 'motion/react';
import { ArrowLeft, Save, CheckCircle, Info, HelpCircle, Pencil, Trash2, AlertTriangle, Clock } from 'lucide-react';
import { Tooltip, TooltipContent, TooltipTrigger } from './ui/tooltip';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from './ui/alert-dialog';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from './ui/dialog';

interface FichaTecnicaIndicadorProps {
  onBack: () => void;
  indicadorId?: string;
  mode: 'create' | 'edit' | 'view';
  isAdmin?: boolean;
  estatusIndicador?: 'Borrador' | 'En revisión' | 'Observado' | 'Completo';
  onSave?: () => void;
  dependencia?: string;
  programaPresupuestario?: string;
  observacion?: string;
  fechaObservacion?: string;
}

export function FichaTecnicaIndicador({ 
  onBack, 
  indicadorId, 
  mode, 
  isAdmin = false,
  estatusIndicador: estatusIndicadorProp,
  onSave,
  dependencia,
  programaPresupuestario,
  observacion: observacionProp,
  fechaObservacion: fechaObservacionProp,
}: FichaTecnicaIndicadorProps) {
  // Estados de control
  const [currentMode, setCurrentMode] = useState<'create' | 'edit' | 'view'>(mode);
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);
  const [eliminacionSolicitada, setEliminacionSolicitada] = useState(false);
  const [modificacionSolicitada, setModificacionSolicitada] = useState(false);
  const [showObservacionesModal, setShowObservacionesModal] = useState(false);
  const [observacionText, setObservacionText] = useState('');
  
  // Simular estado "Observado" para indicadores en modo edición/vista
  // En producción, esto vendría de la API
  const estatusIndicador = estatusIndicadorProp || (mode !== 'create' ? 'Observado' : 'Borrador');
  const observacionData = {
    fecha: fechaObservacionProp || '15 de febrero de 2026, 14:30 hrs',
    observacion: observacionProp || 'Se requiere corregir el método de cálculo del indicador. El denominador debe incluir únicamente la población objetivo del programa, no la población total. Además, es necesario actualizar la línea base con datos del último ciclo escolar disponible (2025-2026). Por favor, verificar también que las variables del indicador estén correctamente definidas y sean congruentes con la fórmula especificada.'
  };
  
  const isReadOnly = currentMode === 'view';

  // Estado del formulario
  const [formData, setFormData] = useState({
    // Datos básicos para creación
    nivelMIR: mode !== 'create' ? 'Fin' : '',
    nombreIndicador: mode !== 'create' ? 'Porcentaje de cobertura educativa' : '',
    unidadResponsable: mode !== 'create' ? 'Dirección de Planeación Educativa' : '',
    objetivoIndicador: mode !== 'create' ? 'Incrementar la cobertura educativa en el nivel medio superior' : '',
    
    // Datos adicionales (solo para edición/vista)
    descripcionIndicador: mode !== 'create' ? 'Mide el porcentaje de estudiantes atendidos respecto a la demanda total' : '',
    metodoCalculo: mode !== 'create' ? '(Total de estudiantes atendidos / Demanda total) * 100' : '',
    unidadMedida: mode !== 'create' ? 'Porcentaje' : '',
    frecuenciaMedicion: mode !== 'create' ? 'Anual' : '',

    // Sección 3: Referencia MIR (Opcional)
    fin: '',
    proposito: '',
    componente: '',
    actividad: '',

    // Sección 4: Mediciones Anteriores
    frecuenciaMedicionAnt: mode !== 'create' ? 'Anual' : '',
    medicion1: mode !== 'create' ? '85.5' : '',
    numerador1: mode !== 'create' ? '15,400' : '',
    denominador1: mode !== 'create' ? '18,000' : '',
    medicion2: mode !== 'create' ? '87.2' : '',
    numerador2: mode !== 'create' ? '16,100' : '',
    denominador2: mode !== 'create' ? '18,450' : '',
    medicion3: mode !== 'create' ? '89.1' : '',
    numerador3: mode !== 'create' ? '16,800' : '',
    denominador3: mode !== 'create' ? '18,850' : '',
    observacionesMediciones: mode !== 'create' ? 'Las mediciones fueron calculadas con base en datos del ciclo escolar.' : '',

    // Ficha individual del indicador (Sección 3 en modo create)
    definicionIndicador: mode !== 'create' ? 'Evalúa el nivel de cobertura del servicio educativo' : '',
    metodologiaCalculo: mode !== 'create' ? '(Estudiantes atendidos / Demanda total) x 100' : '',
    unidadMedidaFicha: mode !== 'create' ? 'Porcentaje' : '',
    frecuenciaMedicionFicha: mode !== 'create' ? 'Anual' : '',
    dimensionMedir: mode !== 'create' ? 'Eficacia' : '',
    tipoIndicador: mode !== 'create' ? 'Estratégico' : '',
    mediosVerificacion: mode !== 'create' ? 'Registros administrativos de la dependencia' : '',
    sentido: mode !== 'create' ? 'Ascendente' : '',
    tipoValorMeta: mode !== 'create' ? 'Relativo' : '',
    
    // Línea Base
    lineaBaseValor: mode !== 'create' ? '85.5' : '',
    lineaBaseAnio: mode !== 'create' ? '2024' : '',
    lineaBasePeriodo: mode !== 'create' ? 'Enero-Diciembre' : '',
    
    // Meta Anual
    metaAnualValor: mode !== 'create' ? '95' : '',
    metaAnualAnio: mode !== 'create' ? '2025' : '',
    metaAnualPeriodo: mode !== 'create' ? 'Anual' : '',
    
    // Variables del indicador - Variable 1
    variable1Nombre: mode !== 'create' ? 'Total de estudiantes atendidos' : '',
    variable1Descripcion: mode !== 'create' ? 'Número total de estudiantes inscritos en el ciclo escolar' : '',
    variable1FuenteInfo: mode !== 'create' ? 'Sistema de Control Escolar' : '',
    variable1UnidadMedida: mode !== 'create' ? 'Personas' : '',
    variable1Frecuencia: mode !== 'create' ? 'Anual' : '',
    variable1MetodoRecopilacion: mode !== 'create' ? 'Registros administrativos' : '',
    
    // Variables del indicador - Variable 2
    variable2Nombre: mode !== 'create' ? 'Demanda total de educación' : '',
    variable2Descripcion: mode !== 'create' ? 'Número total de solicitudes de inscripción' : '',
    variable2FuenteInfo: mode !== 'create' ? 'Sistema de Control Escolar' : '',
    variable2UnidadMedida: mode !== 'create' ? 'Personas' : '',
    variable2Frecuencia: mode !== 'create' ? 'Anual' : '',
    variable2MetodoRecopilacion: mode !== 'create' ? 'Registros administrativos' : '',
    
    // Responsable del indicador
    nombreResponsable: mode !== 'create' ? 'Juan Pérez García' : '',
    areaResponsable: mode !== 'create' ? 'Dirección de Planeación' : '',
    puestoResponsable: mode !== 'create' ? 'Director de Planeación' : '',
    correoResponsable: mode !== 'create' ? 'juan.perez@tlaxcala.gob.mx' : '',
    telefonoResponsable: mode !== 'create' ? '(246) 462-0100' : '',
    
    // Datos adicionales (solo para edición/vista) - sección antigua
    comportamientoIndicador: mode !== 'create' ? 'Ascendente' : '',
  });

  const handleInputChange = (field: string, value: string) => {
    if (!isReadOnly) {
      setFormData({ ...formData, [field]: value });
    }
  };

  const handleGuardarBorrador = () => {
    console.log('Guardar borrador:', formData);
    // Aquí iría la lógica para guardar como borrador
  };

  const handleGuardarYRegresar = () => {
    console.log('Guardar y regresar:', formData);
    // Aquí iría la lógica para guardar y regresar
    
    // Si estamos en modo edición, mostrar mensaje de modificación solicitada
    if (mode === 'edit' || mode === 'view') {
      setModificacionSolicitada(true);
      setCurrentMode('view');
    } else {
      // Si es creación, simplemente regresar
      onBack();
    }
  };

  const handleEditar = () => {
    setCurrentMode('edit');
    setModificacionSolicitada(false);
    setEliminacionSolicitada(false);
  };

  const handleConfirmarEliminacion = () => {
    console.log('Solicitar eliminación del indicador:', indicadorId);
    // Aquí iría la lógica para solicitar eliminación
    setShowDeleteDialog(false);
    setEliminacionSolicitada(true);
    setCurrentMode('view');
  };

  const handleValidarIndicador = () => {
    console.log('Validar indicador:', indicadorId);
    // Aquí iría la lógica para validar el indicador
    alert('Indicador validado exitosamente');
    if (onSave) onSave();
    onBack();
  };

  const handleEnviarObservaciones = () => {
    console.log('Enviar observaciones:', observacionText);
    // Aquí iría la lógica para enviar observaciones
    alert('Observaciones enviadas exitosamente');
    setShowObservacionesModal(false);
    setObservacionText('');
    if (onSave) onSave();
    onBack();
  };

  return (
    <div className="container mx-auto px-6 py-8">
      {/* Encabezado */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="mb-8"
      >
        <Button variant="outline" onClick={onBack} className="mb-4">
          <ArrowLeft className="w-4 h-4 mr-2" />
          Volver al listado
        </Button>

        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-4">
            <div>
              <h1 className="text-3xl mb-2" style={{ color: '#582672', fontWeight: 'bold' }}>
                Ficha Técnica del Indicador
              </h1>
              <div className="h-1 w-24 rounded-full" style={{ backgroundColor: '#582672' }} />
            </div>
            {mode === 'view' && currentMode === 'view' && !isAdmin && (
              <Button
                variant="outline"
                onClick={handleEditar}
                style={{ borderColor: '#691B32', color: '#691B32' }}
                className="hover:bg-opacity-10"
              >
                <Pencil className="w-4 h-4 mr-2" />
                Editar
              </Button>
            )}
          </div>
        </div>

        {mode === 'view' && (
          <div className="space-y-3 mt-4">
            {/* Mensaje de solo lectura */}
            {currentMode === 'view' && !eliminacionSolicitada && !modificacionSolicitada && (
              <div className="p-4 rounded-lg" style={{ backgroundColor: '#58267215' }}>
                <p className="text-sm" style={{ color: '#582672' }}>
                  <strong>Modo solo lectura:</strong> Esta ficha está en modo de visualización. Para editar, haz clic en el botón "Editar".
                </p>
              </div>
            )}

            {/* Mensaje de eliminación solicitada */}
            {eliminacionSolicitada && (
              <div className="p-4 rounded-lg border-2" style={{ borderColor: '#EA8118', backgroundColor: '#EA811815' }}>
                <p className="text-sm font-medium" style={{ color: '#EA8118' }}>
                  <strong>Solicitud de eliminación enviada:</strong> Se ha enviado la solicitud de eliminación de este indicador. La eliminación está pendiente de aprobación por parte del administrador.
                </p>
              </div>
            )}

            {/* Mensaje de modificación solicitada */}
            {modificacionSolicitada && (
              <div className="p-4 rounded-lg border-2" style={{ borderColor: '#86B235', backgroundColor: '#86B23515' }}>
                <p className="text-sm font-medium" style={{ color: '#86B235' }}>
                  <strong>Solicitud de modificación enviada:</strong> Se ha enviado la solicitud de modificación de este indicador. Los cambios están pendientes de validación por parte del administrador.
                </p>
              </div>
            )}
          </div>
        )}
      </motion.div>

      <div className="space-y-6">
        {/* Sección de Observaciones - Solo para indicadores observados o en revisión y NO para admin */}
        {(estatusIndicador === 'Observado' || estatusIndicador === 'En revisión') && mode !== 'create' && !isAdmin && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
          >
            <Card>
              <CardHeader className="bg-white border-b border-gray-200">
                <div className="flex items-center gap-3">
                  <div 
                    className="p-2 rounded-lg" 
                    style={{ backgroundColor: estatusIndicador === 'Observado' ? '#EA8118' : '#582672' }}
                  >
                    {estatusIndicador === 'Observado' ? (
                      <AlertTriangle className="w-5 h-5 text-white" />
                    ) : (
                      <Clock className="w-5 h-5 text-white" />
                    )}
                  </div>
                  <div>
                    <CardTitle className="text-lg text-gray-900">
                      {estatusIndicador === 'Observado' 
                        ? 'Observaciones del Administrador' 
                        : 'Información de Revisión'}
                    </CardTitle>
                    <p className="text-sm text-gray-600 mt-1">
                      {estatusIndicador === 'Observado'
                        ? 'Este indicador requiere correcciones antes de su aprobación'
                        : 'Este indicador está actualmente en proceso de revisión'}
                    </p>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="p-6 space-y-4">
                <div className="space-y-3">
                  <div className="flex items-center gap-2">
                    <Info className="w-4 h-4 text-gray-500" />
                    <span className="text-sm font-medium text-gray-700">
                      {estatusIndicador === 'Observado' ? 'Fecha de observación:' : 'Fecha de envío:'}
                    </span>
                    <span className="text-sm text-gray-600">{observacionData.fecha}</span>
                  </div>
                  
                  <div className="mt-4">
                    <Label className="text-sm font-medium mb-2 block text-gray-700">
                      {estatusIndicador === 'Observado' ? 'Correcciones solicitadas:' : 'Información:'}
                    </Label>
                    <div 
                      className="p-4 rounded-lg text-sm text-gray-700 leading-relaxed"
                      style={{ backgroundColor: '#F9FAFB' }}
                    >
                      {observacionData.observacion}
                    </div>
                  </div>

                  {estatusIndicador === 'Observado' && (
                    <div className="mt-4 p-3 rounded-lg" style={{ backgroundColor: '#691B3210' }}>
                      <p className="text-sm text-gray-700">
                        <strong>Instrucciones:</strong> Por favor, revisa las observaciones y realiza las correcciones necesarias en los campos correspondientes de esta ficha técnica. Una vez corregido, haz clic en "Guardar y solicitar revisión" para enviar nuevamente el indicador a validación.
                      </p>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          </motion.div>
        )}

        {/* Modo Create: Acordeón */}
        {currentMode === 'create' ? (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
          >
            <Accordion type="single" collapsible defaultValue="seccion-1" className="space-y-4">
              {/* Sección 1: Identificación del Indicador */}
              <AccordionItem value="seccion-1" className="border rounded-lg overflow-hidden bg-white">
                <AccordionTrigger className="px-6 hover:no-underline bg-white border-b border-gray-200">
                  <CardTitle className="text-lg" style={{ color: '#582672', fontWeight: 'bold' }}>
                    1. Identificación del Indicador
                  </CardTitle>
                </AccordionTrigger>
                <AccordionContent>
                  <div className="px-6 pb-6 space-y-4">
              {/* Nivel de la MIR */}
              <div>
                <Label htmlFor="nivelMIR" className="text-sm mb-2 block">
                  Nivel de la MIR <span className="text-red-500">*</span>
                </Label>
                <Select
                  value={formData.nivelMIR}
                  onValueChange={(value) => handleInputChange('nivelMIR', value)}
                  disabled={isReadOnly}
                >
                  <SelectTrigger id="nivelMIR" className={isReadOnly ? 'bg-gray-50' : ''}>
                    <SelectValue placeholder="Seleccione el nivel de la MIR" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Fin">Fin</SelectItem>
                    <SelectItem value="Propósito">Propósito</SelectItem>
                    <SelectItem value="Componente">Componente</SelectItem>
                    <SelectItem value="Actividad">Actividad</SelectItem>
                    <SelectItem value="FiME">FiME</SelectItem>
                    <SelectItem value="FiSeG">FiSeG</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label htmlFor="nombreIndicador" className="text-sm mb-2 block">
                  Nombre del indicador <span className="text-red-500">*</span>
                </Label>
                <Input
                  id="nombreIndicador"
                  value={formData.nombreIndicador}
                  onChange={(e) => handleInputChange('nombreIndicador', e.target.value)}
                  placeholder="Ej: Porcentaje de cobertura educativa"
                  disabled={isReadOnly}
                  className={isReadOnly ? 'bg-gray-50' : ''}
                />
              </div>

              {/* Unidad Responsable con dropdown */}
              <div>
                <Label htmlFor="unidadResponsable" className="text-sm mb-2 block">
                  Unidad responsable del indicador <span className="text-red-500">*</span>
                </Label>
                <Select
                  value={formData.unidadResponsable}
                  onValueChange={(value) => handleInputChange('unidadResponsable', value)}
                  disabled={isReadOnly}
                >
                  <SelectTrigger id="unidadResponsable" className={isReadOnly ? 'bg-gray-50' : ''}>
                    <SelectValue placeholder="Seleccione la unidad responsable" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Dirección de Planeación Educativa">Dirección de Planeación Educativa</SelectItem>
                    <SelectItem value="Dirección de Infraestructura y Equipamiento">Dirección de Infraestructura y Equipamiento</SelectItem>
                    <SelectItem value="Dirección de Desarrollo Institucional">Dirección de Desarrollo Institucional</SelectItem>
                    <SelectItem value="Coordinación de Educación Superior">Coordinación de Educación Superior</SelectItem>
                    <SelectItem value="Coordinación de Educación Media Superior">Coordinación de Educación Media Superior</SelectItem>
                    <SelectItem value="Coordinación de Educación Básica">Coordinación de Educación Básica</SelectItem>
                    <SelectItem value="Subdirección de Evaluación y Control">Subdirección de Evaluación y Control</SelectItem>
                    <SelectItem value="Subdirección de Programación y Presupuesto">Subdirección de Programación y Presupuesto</SelectItem>
                    <SelectItem value="Subdirección de Desarrollo Académico">Subdirección de Desarrollo Académico</SelectItem>
                    <SelectItem value="Unidad de Transparencia y Acceso a la Información">Unidad de Transparencia y Acceso a la Información</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Objetivo del indicador */}
              <div>
                <Label htmlFor="objetivoIndicador" className="text-sm mb-2 block">
                  Objetivo del indicador <span className="text-red-500">*</span>
                </Label>
                <Textarea
                  id="objetivoIndicador"
                  value={formData.objetivoIndicador}
                  onChange={(e) => handleInputChange('objetivoIndicador', e.target.value)}
                  placeholder="Describe el objetivo que persigue este indicador..."
                  rows={3}
                  disabled={isReadOnly}
                  className={isReadOnly ? 'bg-gray-50' : ''}
                />
              </div>

              {/* Campos adicionales solo en modo edición/vista */}
              {mode !== 'create' && (
                <div>
                  <Label htmlFor="descripcionIndicador" className="text-sm mb-2 block">
                    Descripción del indicador <span className="text-red-500">*</span>
                  </Label>
                  <Textarea
                    id="descripcionIndicador"
                    value={formData.descripcionIndicador}
                    onChange={(e) => handleInputChange('descripcionIndicador', e.target.value)}
                    placeholder="Describe brevemente qué mide este indicador..."
                    rows={3}
                    disabled={isReadOnly}
                    className={isReadOnly ? 'bg-gray-50' : ''}
                  />
                </div>
              )}
                  </div>
                </AccordionContent>
              </AccordionItem>

        {/* Secciones adicionales - Solo en modo edición/vista */}
        {mode !== 'create' && (
          <>
            {/* Sección 2: Definición del Indicador */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.1 }}
            >
          <Card>
            <CardHeader style={{ backgroundColor: '#D0B78810' }}>
              <CardTitle className="text-lg" style={{ color: '#582672', fontWeight: 'bold' }}>
                2. Definición del Indicador
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6 space-y-4">
              <div>
                <Label htmlFor="objetivoIndicador" className="text-sm mb-2 block">
                  Objetivo del indicador <span className="text-red-500">*</span>
                </Label>
                <Textarea
                  id="objetivoIndicador"
                  value={formData.objetivoIndicador}
                  onChange={(e) => handleInputChange('objetivoIndicador', e.target.value)}
                  placeholder="Describe el objetivo que persigue este indicador..."
                  rows={3}
                  disabled={isReadOnly}
                  className={isReadOnly ? 'bg-gray-50' : ''}
                />
              </div>

              <div>
                <Label htmlFor="metodoCalculo" className="text-sm mb-2 block">
                  Método de cálculo <span className="text-red-500">*</span>
                </Label>
                <Textarea
                  id="metodoCalculo"
                  value={formData.metodoCalculo}
                  onChange={(e) => handleInputChange('metodoCalculo', e.target.value)}
                  placeholder="Ej: (Total de estudiantes atendidos / Demanda total) * 100"
                  rows={2}
                  disabled={isReadOnly}
                  className={isReadOnly ? 'bg-gray-50' : ''}
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="unidadMedida" className="text-sm mb-2 block">
                    Unidad de medida <span className="text-red-500">*</span>
                  </Label>
                  <Select
                    value={formData.unidadMedida}
                    onValueChange={(value) => handleInputChange('unidadMedida', value)}
                    disabled={isReadOnly}
                  >
                    <SelectTrigger className={isReadOnly ? 'bg-gray-50' : ''}>
                      <SelectValue placeholder="Selecciona una unidad" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Porcentaje">Porcentaje</SelectItem>
                      <SelectItem value="Número absoluto">Número absoluto</SelectItem>
                      <SelectItem value="Tasa">Tasa</SelectItem>
                      <SelectItem value="Índice">Índice</SelectItem>
                      <SelectItem value="Razón">Razón</SelectItem>
                      <SelectItem value="Promedio">Promedio</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label htmlFor="frecuenciaMedicion" className="text-sm mb-2 block">
                    Frecuencia de medición <span className="text-red-500">*</span>
                  </Label>
                  <Select
                    value={formData.frecuenciaMedicion}
                    onValueChange={(value) => handleInputChange('frecuenciaMedicion', value)}
                    disabled={isReadOnly}
                  >
                    <SelectTrigger className={isReadOnly ? 'bg-gray-50' : ''}>
                      <SelectValue placeholder="Selecciona la frecuencia" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Mensual">Mensual</SelectItem>
                      <SelectItem value="Bimestral">Bimestral</SelectItem>
                      <SelectItem value="Trimestral">Trimestral</SelectItem>
                      <SelectItem value="Cuatrimestral">Cuatrimestral</SelectItem>
                      <SelectItem value="Semestral">Semestral</SelectItem>
                      <SelectItem value="Anual">Anual</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Sección 3: Referencia MIR (Opcional) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.2 }}
        >
          <Card>
            <CardHeader style={{ backgroundColor: '#D0B78810' }}>
              <div className="flex items-center justify-between">
                <CardTitle className="text-lg" style={{ color: '#582672', fontWeight: 'bold' }}>
                  3. Referencia MIR (informativo)
                </CardTitle>
                <span className="text-sm text-gray-500 italic">Opcional</span>
              </div>
            </CardHeader>
            <CardContent className="p-6 space-y-4">
              <p className="text-sm text-gray-600 mb-4">
                Si este indicador está relacionado con la Matriz de Indicadores para Resultados (MIR), puedes especificar la relación aquí.
              </p>

              <div>
                <Label htmlFor="fin" className="text-sm mb-2 block">
                  Fin
                </Label>
                <Textarea
                  id="fin"
                  value={formData.fin}
                  onChange={(e) => handleInputChange('fin', e.target.value)}
                  placeholder="Objetivo a nivel Fin de la MIR..."
                  rows={2}
                  disabled={isReadOnly}
                  className={isReadOnly ? 'bg-gray-50' : ''}
                />
              </div>

              <div>
                <Label htmlFor="proposito" className="text-sm mb-2 block">
                  Propósito
                </Label>
                <Textarea
                  id="proposito"
                  value={formData.proposito}
                  onChange={(e) => handleInputChange('proposito', e.target.value)}
                  placeholder="Objetivo a nivel Propósito de la MIR..."
                  rows={2}
                  disabled={isReadOnly}
                  className={isReadOnly ? 'bg-gray-50' : ''}
                />
              </div>

              <div>
                <Label htmlFor="componente" className="text-sm mb-2 block">
                  Componente
                </Label>
                <Textarea
                  id="componente"
                  value={formData.componente}
                  onChange={(e) => handleInputChange('componente', e.target.value)}
                  placeholder="Objetivo a nivel Componente de la MIR..."
                  rows={2}
                  disabled={isReadOnly}
                  className={isReadOnly ? 'bg-gray-50' : ''}
                />
              </div>

              <div>
                <Label htmlFor="actividad" className="text-sm mb-2 block">
                  Actividad
                </Label>
                <Textarea
                  id="actividad"
                  value={formData.actividad}
                  onChange={(e) => handleInputChange('actividad', e.target.value)}
                  placeholder="Objetivo a nivel Actividad de la MIR..."
                  rows={2}
                  disabled={isReadOnly}
                  className={isReadOnly ? 'bg-gray-50' : ''}
                />
              </div>
            </CardContent>
          </Card>
        </motion.div>
          </>
        )}

              {/* Sección 2: Mediciones Anteriores */}
              <AccordionItem value="seccion-2" className="border rounded-lg overflow-hidden bg-white">
                <AccordionTrigger className="px-6 hover:no-underline bg-white border-b border-gray-200">
                  <div>
                    <CardTitle className="text-lg text-left" style={{ color: '#582672', fontWeight: 'bold' }}>
                      2. Mediciones anteriores
                    </CardTitle>
                    <p className="text-sm text-gray-600 mt-2 text-left font-normal">
                      Mediciones anteriores del indicador respecto del período en que se propone su instauración, de acuerdo con su frecuencia de medición
                    </p>
                  </div>
                </AccordionTrigger>
                <AccordionContent>
                  <div className="px-6 pb-6 space-y-6">
              {/* Info Box */}
              <div className="p-4 rounded-lg" style={{ backgroundColor: '#58267210' }}>
                <p className="text-sm text-gray-700">
                  De manera adicional al presente formato, se pueden enviar los anexos respectivos, donde se expongan los elementos técnicos utilizados en el cálculo de las mediciones.
                </p>
              </div>

              {/* Frecuencia de medición */}
              <div>
                <Label htmlFor="frecuenciaMedicionAnt" className="text-sm font-medium text-gray-700">
                  Frecuencia de medición
                </Label>
                <Select
                  value={formData.frecuenciaMedicionAnt}
                  onValueChange={(value) => handleInputChange('frecuenciaMedicionAnt', value)}
                  disabled={isReadOnly}
                >
                  <SelectTrigger id="frecuenciaMedicionAnt" className={isReadOnly ? 'bg-gray-50' : ''}>
                    <SelectValue placeholder="Seleccione la frecuencia de medición" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Mensual">Mensual</SelectItem>
                    <SelectItem value="Bimestral">Bimestral</SelectItem>
                    <SelectItem value="Trimestral">Trimestral</SelectItem>
                    <SelectItem value="Cuatrimestral">Cuatrimestral</SelectItem>
                    <SelectItem value="Semestral">Semestral</SelectItem>
                    <SelectItem value="Anual">Anual</SelectItem>
                    <SelectItem value="Bienal">Bienal</SelectItem>
                    <SelectItem value="Trienal">Trienal</SelectItem>
                    <SelectItem value="Quinquenal">Quinquenal</SelectItem>
                    <SelectItem value="Sexenal">Sexenal</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Medición 1 */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 p-4 rounded-lg border border-gray-200">
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <Label htmlFor="medicion1" className="text-sm font-medium text-gray-700">
                      Medición 1
                    </Label>
                    <Tooltip>
                      <TooltipTrigger asChild>
                        <HelpCircle className="w-4 h-4 text-gray-400 cursor-help" />
                      </TooltipTrigger>
                      <TooltipContent className="max-w-xs" style={{ backgroundColor: '#582672' }}>
                        <p>En caso de que el método del cálculo del indicador considere más de dos variables, se deberán agregar las respectivas columnas y registrar el valor de cada una de las variables que se utilizan en el cálculo.</p>
                      </TooltipContent>
                    </Tooltip>
                  </div>
                  <Input
                    id="medicion1"
                    value={formData.medicion1}
                    onChange={(e) => handleInputChange('medicion1', e.target.value)}
                    placeholder="Valor de medición"
                    disabled={isReadOnly}
                    className={isReadOnly ? 'bg-gray-50' : ''}
                  />
                </div>
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <Label htmlFor="numerador1" className="text-sm font-medium text-gray-700">
                      Numerador 1
                    </Label>
                    <Tooltip>
                      <TooltipTrigger asChild>
                        <HelpCircle className="w-4 h-4 text-gray-400 cursor-help" />
                      </TooltipTrigger>
                      <TooltipContent className="max-w-xs" style={{ backgroundColor: '#582672' }}>
                        <p>En caso de que el método del cálculo del indicador considere más de dos variables, se deberán agregar las respectivas columnas y registrar el valor de cada una de las variables que se utilizan en el cálculo.</p>
                      </TooltipContent>
                    </Tooltip>
                  </div>
                  <Input
                    id="numerador1"
                    value={formData.numerador1}
                    onChange={(e) => handleInputChange('numerador1', e.target.value)}
                    placeholder="Valor del numerador"
                    disabled={isReadOnly}
                    className={isReadOnly ? 'bg-gray-50' : ''}
                  />
                </div>
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <Label htmlFor="denominador1" className="text-sm font-medium text-gray-700">
                      Denominador 1
                    </Label>
                    <Tooltip>
                      <TooltipTrigger asChild>
                        <HelpCircle className="w-4 h-4 text-gray-400 cursor-help" />
                      </TooltipTrigger>
                      <TooltipContent className="max-w-xs" style={{ backgroundColor: '#582672' }}>
                        <p>En caso de que el método del cálculo del indicador considere más de dos variables, se deberán agregar las respectivas columnas y registrar el valor de cada una de las variables que se utilizan en el cálculo.</p>
                      </TooltipContent>
                    </Tooltip>
                  </div>
                  <Input
                    id="denominador1"
                    value={formData.denominador1}
                    onChange={(e) => handleInputChange('denominador1', e.target.value)}
                    placeholder="Valor del denominador"
                    disabled={isReadOnly}
                    className={isReadOnly ? 'bg-gray-50' : ''}
                  />
                </div>
              </div>

              {/* Medición 2 */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 p-4 rounded-lg border border-gray-200">
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <Label htmlFor="medicion2" className="text-sm font-medium text-gray-700">
                      Medición 2
                    </Label>
                    <Tooltip>
                      <TooltipTrigger asChild>
                        <HelpCircle className="w-4 h-4 text-gray-400 cursor-help" />
                      </TooltipTrigger>
                      <TooltipContent className="max-w-xs" style={{ backgroundColor: '#582672' }}>
                        <p>En caso de que el método del cálculo del indicador considere más de dos variables, se deberán agregar las respectivas columnas y registrar el valor de cada una de las variables que se utilizan en el cálculo.</p>
                      </TooltipContent>
                    </Tooltip>
                  </div>
                  <Input
                    id="medicion2"
                    value={formData.medicion2}
                    onChange={(e) => handleInputChange('medicion2', e.target.value)}
                    placeholder="Valor de medición"
                    disabled={isReadOnly}
                    className={isReadOnly ? 'bg-gray-50' : ''}
                  />
                </div>
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <Label htmlFor="numerador2" className="text-sm font-medium text-gray-700">
                      Numerador 2
                    </Label>
                    <Tooltip>
                      <TooltipTrigger asChild>
                        <HelpCircle className="w-4 h-4 text-gray-400 cursor-help" />
                      </TooltipTrigger>
                      <TooltipContent className="max-w-xs" style={{ backgroundColor: '#582672' }}>
                        <p>En caso de que el método del cálculo del indicador considere más de dos variables, se deberán agregar las respectivas columnas y registrar el valor de cada una de las variables que se utilizan en el cálculo.</p>
                      </TooltipContent>
                    </Tooltip>
                  </div>
                  <Input
                    id="numerador2"
                    value={formData.numerador2}
                    onChange={(e) => handleInputChange('numerador2', e.target.value)}
                    placeholder="Valor del numerador"
                    disabled={isReadOnly}
                    className={isReadOnly ? 'bg-gray-50' : ''}
                  />
                </div>
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <Label htmlFor="denominador2" className="text-sm font-medium text-gray-700">
                      Denominador 2
                    </Label>
                    <Tooltip>
                      <TooltipTrigger asChild>
                        <HelpCircle className="w-4 h-4 text-gray-400 cursor-help" />
                      </TooltipTrigger>
                      <TooltipContent className="max-w-xs" style={{ backgroundColor: '#582672' }}>
                        <p>En caso de que el método del cálculo del indicador considere más de dos variables, se deberán agregar las respectivas columnas y registrar el valor de cada una de las variables que se utilizan en el cálculo.</p>
                      </TooltipContent>
                    </Tooltip>
                  </div>
                  <Input
                    id="denominador2"
                    value={formData.denominador2}
                    onChange={(e) => handleInputChange('denominador2', e.target.value)}
                    placeholder="Valor del denominador"
                    disabled={isReadOnly}
                    className={isReadOnly ? 'bg-gray-50' : ''}
                  />
                </div>
              </div>

              {/* Medición 3 */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 p-4 rounded-lg border border-gray-200">
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <Label htmlFor="medicion3" className="text-sm font-medium text-gray-700">
                      Medición 3
                    </Label>
                    <Tooltip>
                      <TooltipTrigger asChild>
                        <HelpCircle className="w-4 h-4 text-gray-400 cursor-help" />
                      </TooltipTrigger>
                      <TooltipContent className="max-w-xs" style={{ backgroundColor: '#582672' }}>
                        <p>En caso de que el método del cálculo del indicador considere más de dos variables, se deberán agregar las respectivas columnas y registrar el valor de cada una de las variables que se utilizan en el cálculo.</p>
                      </TooltipContent>
                    </Tooltip>
                  </div>
                  <Input
                    id="medicion3"
                    value={formData.medicion3}
                    onChange={(e) => handleInputChange('medicion3', e.target.value)}
                    placeholder="Valor de medición"
                    disabled={isReadOnly}
                    className={isReadOnly ? 'bg-gray-50' : ''}
                  />
                </div>
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <Label htmlFor="numerador3" className="text-sm font-medium text-gray-700">
                      Numerador 3
                    </Label>
                    <Tooltip>
                      <TooltipTrigger asChild>
                        <HelpCircle className="w-4 h-4 text-gray-400 cursor-help" />
                      </TooltipTrigger>
                      <TooltipContent className="max-w-xs" style={{ backgroundColor: '#582672' }}>
                        <p>En caso de que el método del cálculo del indicador considere más de dos variables, se deberán agregar las respectivas columnas y registrar el valor de cada una de las variables que se utilizan en el cálculo.</p>
                      </TooltipContent>
                    </Tooltip>
                  </div>
                  <Input
                    id="numerador3"
                    value={formData.numerador3}
                    onChange={(e) => handleInputChange('numerador3', e.target.value)}
                    placeholder="Valor del numerador"
                    disabled={isReadOnly}
                    className={isReadOnly ? 'bg-gray-50' : ''}
                  />
                </div>
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <Label htmlFor="denominador3" className="text-sm font-medium text-gray-700">
                      Denominador 3
                    </Label>
                    <Tooltip>
                      <TooltipTrigger asChild>
                        <HelpCircle className="w-4 h-4 text-gray-400 cursor-help" />
                      </TooltipTrigger>
                      <TooltipContent className="max-w-xs" style={{ backgroundColor: '#582672' }}>
                        <p>En caso de que el método del cálculo del indicador considere más de dos variables, se deberán agregar las respectivas columnas y registrar el valor de cada una de las variables que se utilizan en el cálculo.</p>
                      </TooltipContent>
                    </Tooltip>
                  </div>
                  <Input
                    id="denominador3"
                    value={formData.denominador3}
                    onChange={(e) => handleInputChange('denominador3', e.target.value)}
                    placeholder="Valor del denominador"
                    disabled={isReadOnly}
                    className={isReadOnly ? 'bg-gray-50' : ''}
                  />
                </div>
              </div>

              {/* Observaciones */}
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <Label htmlFor="observacionesMediciones" className="text-sm font-medium text-gray-700">
                    Observaciones
                  </Label>
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <HelpCircle className="w-4 h-4 text-gray-400 cursor-help" />
                    </TooltipTrigger>
                    <TooltipContent className="max-w-sm" style={{ backgroundColor: '#582672' }}>
                      <p>En este campo se pueden registrar aquellas observaciones que se quieran emitir respecto del cálculo de las mediciones.</p>
                      <p className="mt-2">En caso de que no se puedan realizar u obtener las mediciones, en este campo se debe anotar la justificación. Aplica para aquellos casos en donde los responsables del Pp no cuentan con los insumos para realizar el cálculo o las estimaciones. Por ejemplo, la ausencia de encuestas, censos, publicaciones nacionales e internacionales, etc.</p>
                    </TooltipContent>
                  </Tooltip>
                </div>
                <Textarea
                  id="observacionesMediciones"
                  value={formData.observacionesMediciones}
                  onChange={(e) => handleInputChange('observacionesMediciones', e.target.value)}
                  placeholder="Registre aquí las observaciones o justificaciones sobre las mediciones..."
                  rows={4}
                  disabled={isReadOnly}
                  className={isReadOnly ? 'bg-gray-50' : ''}
                />
              </div>
                  </div>
                </AccordionContent>
              </AccordionItem>

              {/* Sección 3: Ficha individual */}
              <AccordionItem value="seccion-3" className="border rounded-lg overflow-hidden bg-white">
                <AccordionTrigger className="px-6 hover:no-underline bg-white border-b border-gray-200">
                  <CardTitle className="text-lg" style={{ color: '#582672', fontWeight: 'bold' }}>
                    3. Ficha individual
                  </CardTitle>
                </AccordionTrigger>
                <AccordionContent>
                  <div className="px-6 pb-6 space-y-4">
                {/* Info box */}
                <div className="flex gap-3 p-4 rounded-lg border" style={{ borderColor: '#582672', backgroundColor: '#58267210' }}>
                  <Info className="w-5 h-5 flex-shrink-0 mt-0.5" style={{ color: '#582672' }} />
                  <p className="text-sm text-gray-700 leading-relaxed">
                    Esta información deberá ser llenada para cada variable que compone el indicador de acuerdo con su método de cálculo. En la presente ficha se consideran únicamente dos variables, no obstante, en el caso que el indicador se componga de más de dos variables, se deben añadir las casillas con la información correspondiente para las variables adicionales.
                    <br /><br />
                    *Para mayor detalle sobre los criterios técnicos que deben considerarse en cada campo puede consultarse la Guía para el Diseño de Indicadores Estratégicos, disponible en: <a href="https://www.gob.mx/cms/uploads/attachment/file/154446/Guia_Indicadores.pdf" target="_blank" rel="noopener noreferrer" className="underline hover:opacity-80" style={{ color: '#691B32' }}>https://www.gob.mx/cms/uploads/attachment/file/154446/Guia_Indicadores.pdf</a>
                  </p>
                </div>

                {/* Definición */}
                <div>
                  <Label htmlFor="definicionIndicador" className="text-sm mb-2 block">
                    Definición <span className="text-red-500">*</span>
                  </Label>
                  <Textarea
                    id="definicionIndicador"
                    value={formData.definicionIndicador}
                    onChange={(e) => handleInputChange('definicionIndicador', e.target.value)}
                    placeholder="Definición del indicador..."
                    rows={3}
                    disabled={isReadOnly}
                    className={isReadOnly ? 'bg-gray-50' : ''}
                  />
                </div>

                {/* Método de cálculo */}
                <div>
                  <Label htmlFor="metodologiaCalculo" className="text-sm mb-2 block">
                    Método de cálculo <span className="text-red-500">*</span>
                  </Label>
                  <Textarea
                    id="metodologiaCalculo"
                    value={formData.metodologiaCalculo}
                    onChange={(e) => handleInputChange('metodologiaCalculo', e.target.value)}
                    placeholder="Ej: (Numerador / Denominador) * 100"
                    rows={2}
                    disabled={isReadOnly}
                    className={isReadOnly ? 'bg-gray-50' : ''}
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {/* Unidad de medida */}
                  <div>
                    <Label htmlFor="unidadMedidaFicha" className="text-sm mb-2 block">
                      Unidad de medida <span className="text-red-500">*</span>
                    </Label>
                    <Select
                      value={formData.unidadMedidaFicha}
                      onValueChange={(value) => handleInputChange('unidadMedidaFicha', value)}
                      disabled={isReadOnly}
                    >
                      <SelectTrigger id="unidadMedidaFicha" className={isReadOnly ? 'bg-gray-50' : ''}>
                        <SelectValue placeholder="Seleccione la unidad de medida" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Porcentaje">Porcentaje</SelectItem>
                        <SelectItem value="Número absoluto">Número absoluto</SelectItem>
                        <SelectItem value="Tasa">Tasa</SelectItem>
                        <SelectItem value="Índice">Índice</SelectItem>
                        <SelectItem value="Razón">Razón</SelectItem>
                        <SelectItem value="Promedio">Promedio</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  {/* Frecuencia de medición */}
                  <div>
                    <Label htmlFor="frecuenciaMedicionFicha" className="text-sm mb-2 block">
                      Frecuencia de medición <span className="text-red-500">*</span>
                    </Label>
                    <Select
                      value={formData.frecuenciaMedicionFicha}
                      onValueChange={(value) => handleInputChange('frecuenciaMedicionFicha', value)}
                      disabled={isReadOnly}
                    >
                      <SelectTrigger id="frecuenciaMedicionFicha" className={isReadOnly ? 'bg-gray-50' : ''}>
                        <SelectValue placeholder="Seleccione la frecuencia" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Mensual">Mensual</SelectItem>
                        <SelectItem value="Bimestral">Bimestral</SelectItem>
                        <SelectItem value="Trimestral">Trimestral</SelectItem>
                        <SelectItem value="Cuatrimestral">Cuatrimestral</SelectItem>
                        <SelectItem value="Semestral">Semestral</SelectItem>
                        <SelectItem value="Anual">Anual</SelectItem>
                        <SelectItem value="Bienal">Bienal</SelectItem>
                        <SelectItem value="Trienal">Trienal</SelectItem>
                        <SelectItem value="Quinquenal">Quinquenal</SelectItem>
                        <SelectItem value="Sexenal">Sexenal</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {/* Dimensión a medir */}
                  <div>
                    <Label htmlFor="dimensionMedir" className="text-sm mb-2 block">
                      Dimensión a medir <span className="text-red-500">*</span>
                    </Label>
                    <Select
                      value={formData.dimensionMedir}
                      onValueChange={(value) => handleInputChange('dimensionMedir', value)}
                      disabled={isReadOnly}
                    >
                      <SelectTrigger id="dimensionMedir" className={isReadOnly ? 'bg-gray-50' : ''}>
                        <SelectValue placeholder="Seleccione la dimensión" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Eficiencia">Eficiencia</SelectItem>
                        <SelectItem value="Eficacia">Eficacia</SelectItem>
                        <SelectItem value="Calidad">Calidad</SelectItem>
                        <SelectItem value="Economía">Economía</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  {/* Tipo de indicador */}
                  <div>
                    <Label className="text-sm mb-2 block">
                      Tipo de indicador <span className="text-red-500">*</span>
                    </Label>
                    <RadioGroup
                      value={formData.tipoIndicador}
                      onValueChange={(value) => handleInputChange('tipoIndicador', value)}
                      disabled={isReadOnly}
                      className="flex gap-4"
                    >
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="Estratégico" id="tipo-estrategico" />
                        <Label htmlFor="tipo-estrategico" className="font-normal cursor-pointer">Estratégico</Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="Gestión" id="tipo-gestion" />
                        <Label htmlFor="tipo-gestion" className="font-normal cursor-pointer">Gestión</Label>
                      </div>
                    </RadioGroup>
                  </div>
                </div>

                {/* Medios de verificación */}
                <div>
                  <Label htmlFor="mediosVerificacion" className="text-sm mb-2 block">
                    Medios de verificación <span className="text-red-500">*</span>
                  </Label>
                  <Textarea
                    id="mediosVerificacion"
                    value={formData.mediosVerificacion}
                    onChange={(e) => handleInputChange('mediosVerificacion', e.target.value)}
                    placeholder="Describa los medios de verificación..."
                    rows={3}
                    disabled={isReadOnly}
                    className={isReadOnly ? 'bg-gray-50' : ''}
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {/* Sentido */}
                  <div>
                    <Label className="text-sm mb-2 block">
                      Sentido <span className="text-red-500">*</span>
                    </Label>
                    <RadioGroup
                      value={formData.sentido}
                      onValueChange={(value) => handleInputChange('sentido', value)}
                      disabled={isReadOnly}
                      className="flex gap-4"
                    >
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="Ascendente" id="sentido-ascendente" />
                        <Label htmlFor="sentido-ascendente" className="font-normal cursor-pointer">Ascendente</Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="Descendente" id="sentido-descendente" />
                        <Label htmlFor="sentido-descendente" className="font-normal cursor-pointer">Descendente</Label>
                      </div>
                    </RadioGroup>
                  </div>

                  {/* Tipo de valor de la meta */}
                  <div>
                    <Label className="text-sm mb-2 block">
                      Tipo de valor de la meta <span className="text-red-500">*</span>
                    </Label>
                    <RadioGroup
                      value={formData.tipoValorMeta}
                      onValueChange={(value) => handleInputChange('tipoValorMeta', value)}
                      disabled={isReadOnly}
                      className="flex gap-4"
                    >
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="Absoluto" id="tipo-absoluto" />
                        <Label htmlFor="tipo-absoluto" className="font-normal cursor-pointer">Absoluto</Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="Relativo" id="tipo-relativo" />
                        <Label htmlFor="tipo-relativo" className="font-normal cursor-pointer">Relativo</Label>
                      </div>
                    </RadioGroup>
                  </div>
                </div>

                {/* Línea Base */}
                <div className="mt-6 pt-6 border-t border-gray-200">
                  <h4 className="text-md font-semibold mb-4" style={{ color: '#582672' }}>
                    Línea base
                  </h4>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                      <Label htmlFor="lineaBaseValor" className="text-sm mb-2 block">
                        Valor <span className="text-red-500">*</span>
                      </Label>
                      <Input
                        id="lineaBaseValor"
                        value={formData.lineaBaseValor || ''}
                        onChange={(e) => handleInputChange('lineaBaseValor', e.target.value)}
                        placeholder="Ej: 85.5"
                        disabled={isReadOnly}
                        className={isReadOnly ? 'bg-gray-50' : ''}
                      />
                    </div>
                    <div>
                      <Label htmlFor="lineaBaseAnio" className="text-sm mb-2 block">
                        Año <span className="text-red-500">*</span>
                      </Label>
                      <Input
                        id="lineaBaseAnio"
                        value={formData.lineaBaseAnio || ''}
                        onChange={(e) => handleInputChange('lineaBaseAnio', e.target.value)}
                        placeholder="Ej: 2024"
                        disabled={isReadOnly}
                        className={isReadOnly ? 'bg-gray-50' : ''}
                      />
                    </div>
                    <div>
                      <Label htmlFor="lineaBasePeriodo" className="text-sm mb-2 block">
                        Periodo específico <span className="text-red-500">*</span>
                      </Label>
                      <Input
                        id="lineaBasePeriodo"
                        value={formData.lineaBasePeriodo || ''}
                        onChange={(e) => handleInputChange('lineaBasePeriodo', e.target.value)}
                        placeholder="Ej: Primer trimestre"
                        disabled={isReadOnly}
                        className={isReadOnly ? 'bg-gray-50' : ''}
                      />
                    </div>
                  </div>
                </div>

                {/* Meta Anual */}
                <div className="mt-6 pt-6 border-t border-gray-200">
                  <h4 className="text-md font-semibold mb-4" style={{ color: '#582672' }}>
                    Meta anual
                  </h4>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                      <Label htmlFor="metaAnualValor" className="text-sm mb-2 block">
                        Valor <span className="text-red-500">*</span>
                      </Label>
                      <Input
                        id="metaAnualValor"
                        value={formData.metaAnualValor || ''}
                        onChange={(e) => handleInputChange('metaAnualValor', e.target.value)}
                        placeholder="Ej: 90"
                        disabled={isReadOnly}
                        className={isReadOnly ? 'bg-gray-50' : ''}
                      />
                    </div>
                    <div>
                      <Label htmlFor="metaAnualAnio" className="text-sm mb-2 block">
                        Año <span className="text-red-500">*</span>
                      </Label>
                      <Input
                        id="metaAnualAnio"
                        value={formData.metaAnualAnio || ''}
                        onChange={(e) => handleInputChange('metaAnualAnio', e.target.value)}
                        placeholder="Ej: 2025"
                        disabled={isReadOnly}
                        className={isReadOnly ? 'bg-gray-50' : ''}
                      />
                    </div>
                    <div>
                      <Label htmlFor="metaAnualPeriodo" className="text-sm mb-2 block">
                        Periodo de cumplimiento de la meta <span className="text-red-500">*</span>
                      </Label>
                      <Input
                        id="metaAnualPeriodo"
                        value={formData.metaAnualPeriodo || ''}
                        onChange={(e) => handleInputChange('metaAnualPeriodo', e.target.value)}
                        placeholder="Ej: Anual"
                        disabled={isReadOnly}
                        className={isReadOnly ? 'bg-gray-50' : ''}
                      />
                    </div>
                  </div>
                </div>

                {/* Características de las variables del indicador */}
                <div className="mt-6 pt-6 border-t border-gray-200">
                  <h4 className="text-md font-semibold mb-4" style={{ color: '#582672' }}>
                    Características de las variables del indicador
                  </h4>
                  
                  {/* Variable 1 */}
                  <div className="mb-6 p-4 rounded-lg" style={{ backgroundColor: '#58267208' }}>
                    <h5 className="text-sm font-semibold mb-3" style={{ color: '#582672' }}>
                      Variable 1
                    </h5>
                    <div className="space-y-4">
                      <div>
                        <Label htmlFor="variable1Nombre" className="text-sm mb-2 block">
                          Nombre de la variable 1 <span className="text-red-500">*</span>
                        </Label>
                        <Input
                          id="variable1Nombre"
                          value={formData.variable1Nombre || ''}
                          onChange={(e) => handleInputChange('variable1Nombre', e.target.value)}
                          placeholder="Nombre de la variable..."
                          disabled={isReadOnly}
                          className={isReadOnly ? 'bg-gray-50' : ''}
                        />
                      </div>
                      <div>
                        <Label htmlFor="variable1Descripcion" className="text-sm mb-2 block">
                          Descripción de la variable 1 <span className="text-red-500">*</span>
                        </Label>
                        <Textarea
                          id="variable1Descripcion"
                          value={formData.variable1Descripcion || ''}
                          onChange={(e) => handleInputChange('variable1Descripcion', e.target.value)}
                          placeholder="Descripción de la variable..."
                          rows={2}
                          disabled={isReadOnly}
                          className={isReadOnly ? 'bg-gray-50' : ''}
                        />
                      </div>
                      <div>
                        <Label htmlFor="variable1FuenteInfo" className="text-sm mb-2 block">
                          Fuente de Información (Medio de verificación) de la variable 1 <span className="text-red-500">*</span>
                        </Label>
                        <Input
                          id="variable1FuenteInfo"
                          value={formData.variable1FuenteInfo || ''}
                          onChange={(e) => handleInputChange('variable1FuenteInfo', e.target.value)}
                          placeholder="Fuente de información..."
                          disabled={isReadOnly}
                          className={isReadOnly ? 'bg-gray-50' : ''}
                        />
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div>
                          <Label htmlFor="variable1UnidadMedida" className="text-sm mb-2 block">
                            Unidad de Medida de la variable 1 <span className="text-red-500">*</span>
                          </Label>
                          <Input
                            id="variable1UnidadMedida"
                            value={formData.variable1UnidadMedida || ''}
                            onChange={(e) => handleInputChange('variable1UnidadMedida', e.target.value)}
                            placeholder="Unidad..."
                            disabled={isReadOnly}
                            className={isReadOnly ? 'bg-gray-50' : ''}
                          />
                        </div>
                        <div>
                          <Label htmlFor="variable1Frecuencia" className="text-sm mb-2 block">
                            Frecuencia de medición de la variable 1 <span className="text-red-500">*</span>
                          </Label>
                          <Select
                            value={formData.variable1Frecuencia || ''}
                            onValueChange={(value) => handleInputChange('variable1Frecuencia', value)}
                            disabled={isReadOnly}
                          >
                            <SelectTrigger id="variable1Frecuencia" className={isReadOnly ? 'bg-gray-50' : ''}>
                              <SelectValue placeholder="Seleccione" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="Mensual">Mensual</SelectItem>
                              <SelectItem value="Bimestral">Bimestral</SelectItem>
                              <SelectItem value="Trimestral">Trimestral</SelectItem>
                              <SelectItem value="Cuatrimestral">Cuatrimestral</SelectItem>
                              <SelectItem value="Semestral">Semestral</SelectItem>
                              <SelectItem value="Anual">Anual</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                        <div>
                          <Label htmlFor="variable1MetodoRecopilacion" className="text-sm mb-2 block">
                            Método de recopilación de datos de la variable 1 <span className="text-red-500">*</span>
                          </Label>
                          <Input
                            id="variable1MetodoRecopilacion"
                            value={formData.variable1MetodoRecopilacion || ''}
                            onChange={(e) => handleInputChange('variable1MetodoRecopilacion', e.target.value)}
                            placeholder="Método..."
                            disabled={isReadOnly}
                            className={isReadOnly ? 'bg-gray-50' : ''}
                          />
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Variable 2 */}
                  <div className="p-4 rounded-lg" style={{ backgroundColor: '#D0B78810' }}>
                    <h5 className="text-sm font-semibold mb-3" style={{ color: '#582672' }}>
                      Variable 2
                    </h5>
                    <div className="space-y-4">
                      <div>
                        <Label htmlFor="variable2Nombre" className="text-sm mb-2 block">
                          Nombre de la variable 2 <span className="text-red-500">*</span>
                        </Label>
                        <Input
                          id="variable2Nombre"
                          value={formData.variable2Nombre || ''}
                          onChange={(e) => handleInputChange('variable2Nombre', e.target.value)}
                          placeholder="Nombre de la variable..."
                          disabled={isReadOnly}
                          className={isReadOnly ? 'bg-gray-50' : ''}
                        />
                      </div>
                      <div>
                        <Label htmlFor="variable2Descripcion" className="text-sm mb-2 block">
                          Descripción de la variable 2 <span className="text-red-500">*</span>
                        </Label>
                        <Textarea
                          id="variable2Descripcion"
                          value={formData.variable2Descripcion || ''}
                          onChange={(e) => handleInputChange('variable2Descripcion', e.target.value)}
                          placeholder="Descripción de la variable..."
                          rows={2}
                          disabled={isReadOnly}
                          className={isReadOnly ? 'bg-gray-50' : ''}
                        />
                      </div>
                      <div>
                        <Label htmlFor="variable2FuenteInfo" className="text-sm mb-2 block">
                          Fuente de Información (Medio de verificación) de la variable 2 <span className="text-red-500">*</span>
                        </Label>
                        <Input
                          id="variable2FuenteInfo"
                          value={formData.variable2FuenteInfo || ''}
                          onChange={(e) => handleInputChange('variable2FuenteInfo', e.target.value)}
                          placeholder="Fuente de información..."
                          disabled={isReadOnly}
                          className={isReadOnly ? 'bg-gray-50' : ''}
                        />
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div>
                          <Label htmlFor="variable2UnidadMedida" className="text-sm mb-2 block">
                            Unidad de Medida de la variable 2 <span className="text-red-500">*</span>
                          </Label>
                          <Input
                            id="variable2UnidadMedida"
                            value={formData.variable2UnidadMedida || ''}
                            onChange={(e) => handleInputChange('variable2UnidadMedida', e.target.value)}
                            placeholder="Unidad..."
                            disabled={isReadOnly}
                            className={isReadOnly ? 'bg-gray-50' : ''}
                          />
                        </div>
                        <div>
                          <Label htmlFor="variable2Frecuencia" className="text-sm mb-2 block">
                            Frecuencia de medición de la variable 2 <span className="text-red-500">*</span>
                          </Label>
                          <Select
                            value={formData.variable2Frecuencia || ''}
                            onValueChange={(value) => handleInputChange('variable2Frecuencia', value)}
                            disabled={isReadOnly}
                          >
                            <SelectTrigger id="variable2Frecuencia" className={isReadOnly ? 'bg-gray-50' : ''}>
                              <SelectValue placeholder="Seleccione" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="Mensual">Mensual</SelectItem>
                              <SelectItem value="Bimestral">Bimestral</SelectItem>
                              <SelectItem value="Trimestral">Trimestral</SelectItem>
                              <SelectItem value="Cuatrimestral">Cuatrimestral</SelectItem>
                              <SelectItem value="Semestral">Semestral</SelectItem>
                              <SelectItem value="Anual">Anual</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                        <div>
                          <Label htmlFor="variable2MetodoRecopilacion" className="text-sm mb-2 block">
                            Método de recopilación de datos de la variable 2 <span className="text-red-500">*</span>
                          </Label>
                          <Input
                            id="variable2MetodoRecopilacion"
                            value={formData.variable2MetodoRecopilacion || ''}
                            onChange={(e) => handleInputChange('variable2MetodoRecopilacion', e.target.value)}
                            placeholder="Método..."
                            disabled={isReadOnly}
                            className={isReadOnly ? 'bg-gray-50' : ''}
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                  </div>
                </AccordionContent>
              </AccordionItem>

              {/* Sección 4: Responsable del indicador */}
              <AccordionItem value="seccion-4" className="border rounded-lg overflow-hidden bg-white">
                <AccordionTrigger className="px-6 hover:no-underline bg-white border-b border-gray-200">
                  <CardTitle className="text-lg" style={{ color: '#582672', fontWeight: 'bold' }}>
                    4. Responsable del indicador
                  </CardTitle>
                </AccordionTrigger>
                <AccordionContent>
                  <div className="px-6 pb-6 space-y-4">
                    {/* Nombre del responsable */}
                    <div>
                      <Label htmlFor="nombreResponsable" className="text-sm mb-2 block">
                        Nombre del responsable de la información del indicador <span className="text-red-500">*</span>
                      </Label>
                      <Input
                        id="nombreResponsable"
                        value={formData.nombreResponsable || ''}
                        onChange={(e) => handleInputChange('nombreResponsable', e.target.value)}
                        placeholder="Nombre completo del responsable"
                        disabled={isReadOnly}
                        className={isReadOnly ? 'bg-gray-50' : ''}
                      />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {/* Área */}
                      <div>
                        <Label htmlFor="areaResponsable" className="text-sm mb-2 block">
                          Área <span className="text-red-500">*</span>
                        </Label>
                        <Input
                          id="areaResponsable"
                          value={formData.areaResponsable || ''}
                          onChange={(e) => handleInputChange('areaResponsable', e.target.value)}
                          placeholder="Área o departamento"
                          disabled={isReadOnly}
                          className={isReadOnly ? 'bg-gray-50' : ''}
                        />
                      </div>

                      {/* Puesto */}
                      <div>
                        <Label htmlFor="puestoResponsable" className="text-sm mb-2 block">
                          Puesto <span className="text-red-500">*</span>
                        </Label>
                        <Input
                          id="puestoResponsable"
                          value={formData.puestoResponsable || ''}
                          onChange={(e) => handleInputChange('puestoResponsable', e.target.value)}
                          placeholder="Puesto o cargo"
                          disabled={isReadOnly}
                          className={isReadOnly ? 'bg-gray-50' : ''}
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {/* Correo electrónico */}
                      <div>
                        <Label htmlFor="correoResponsable" className="text-sm mb-2 block">
                          Correo electrónico <span className="text-red-500">*</span>
                        </Label>
                        <Input
                          id="correoResponsable"
                          type="email"
                          value={formData.correoResponsable || ''}
                          onChange={(e) => handleInputChange('correoResponsable', e.target.value)}
                          placeholder="correo@ejemplo.com"
                          disabled={isReadOnly}
                          className={isReadOnly ? 'bg-gray-50' : ''}
                        />
                      </div>

                      {/* Teléfono */}
                      <div>
                        <Label htmlFor="telefonoResponsable" className="text-sm mb-2 block">
                          Teléfono <span className="text-red-500">*</span>
                        </Label>
                        <Input
                          id="telefonoResponsable"
                          type="tel"
                          value={formData.telefonoResponsable || ''}
                          onChange={(e) => handleInputChange('telefonoResponsable', e.target.value)}
                          placeholder="(000) 000-0000"
                          disabled={isReadOnly}
                          className={isReadOnly ? 'bg-gray-50' : ''}
                        />
                      </div>
                    </div>
                  </div>
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </motion.div>
        ) : (
          <>
            {/* Modo Edit/View: Sin acordeón - Mostrando todas las secciones */}
            
            {/* Sección de Observaciones - Solo para indicadores observados o en revisión y NO para admin */}
            {(estatusIndicador === 'Observado' || estatusIndicador === 'En revisión') && !isAdmin && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
              >
                <Card>
                  <CardHeader className="bg-white border-b border-gray-200">
                    <div className="flex items-center gap-3">
                      <div 
                        className="p-2 rounded-lg" 
                        style={{ backgroundColor: estatusIndicador === 'Observado' ? '#EA8118' : '#582672' }}
                      >
                        {estatusIndicador === 'Observado' ? (
                          <AlertTriangle className="w-5 h-5 text-white" />
                        ) : (
                          <Clock className="w-5 h-5 text-white" />
                        )}
                      </div>
                      <div>
                        <CardTitle className="text-lg text-gray-900">
                          {estatusIndicador === 'Observado' 
                            ? 'Observaciones del Administrador' 
                            : 'Información de Revisión'}
                        </CardTitle>
                        <p className="text-sm text-gray-600 mt-1">
                          {estatusIndicador === 'Observado'
                            ? 'Este indicador requiere correcciones antes de su aprobación'
                            : 'Este indicador está actualmente en proceso de revisión'}
                        </p>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="p-6 space-y-4">
                    <div className="space-y-3">
                      <div className="flex items-center gap-2">
                        <Info className="w-4 h-4 text-gray-500" />
                        <span className="text-sm font-medium text-gray-700">
                          {estatusIndicador === 'Observado' ? 'Fecha de observación:' : 'Fecha de envío:'}
                        </span>
                        <span className="text-sm text-gray-600">{observacionData.fecha}</span>
                      </div>
                      
                      <div className="mt-4">
                        <Label className="text-sm font-medium mb-2 block text-gray-700">
                          {estatusIndicador === 'Observado' ? 'Correcciones solicitadas:' : 'Información:'}
                        </Label>
                        <div 
                          className="p-4 rounded-lg text-sm text-gray-700 leading-relaxed"
                          style={{ backgroundColor: '#F9FAFB' }}
                        >
                          {observacionData.observacion}
                        </div>
                      </div>

                      {estatusIndicador === 'Observado' && (
                        <div className="mt-4 p-3 rounded-lg" style={{ backgroundColor: '#691B3210' }}>
                          <p className="text-sm text-gray-700">
                            <strong>Instrucciones:</strong> Por favor, revisa las observaciones y realiza las correcciones necesarias en los campos correspondientes de esta ficha técnica. Una vez corregido, haz clic en "Guardar y solicitar revisión" para enviar nuevamente el indicador a validación.
                          </p>
                        </div>
                      )}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            )}
            
            {/* Sección 1: Identificación del Indicador */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
            >
              <Card>
                <CardHeader className="bg-white border-b border-gray-200">
                  <CardTitle className="text-lg" style={{ color: '#582672', fontWeight: 'bold' }}>
                    1. Identificación del Indicador
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-6 space-y-4">
                  {/* Nivel de la MIR */}
                  <div>
                    <Label htmlFor="nivelMIR-view" className="text-sm mb-2 block">
                      Nivel de la MIR <span className="text-red-500">*</span>
                    </Label>
                    <Select
                      value={formData.nivelMIR}
                      onValueChange={(value) => handleInputChange('nivelMIR', value)}
                      disabled={isReadOnly}
                    >
                      <SelectTrigger id="nivelMIR-view" className={isReadOnly ? 'bg-gray-50' : ''}>
                        <SelectValue placeholder="Seleccione el nivel de la MIR" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Fin">Fin</SelectItem>
                        <SelectItem value="Propósito">Propósito</SelectItem>
                        <SelectItem value="Componente">Componente</SelectItem>
                        <SelectItem value="Actividad">Actividad</SelectItem>
                        <SelectItem value="FiME">FiME</SelectItem>
                        <SelectItem value="FiSeG">FiSeG</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label htmlFor="nombreIndicador-view" className="text-sm mb-2 block">
                      Nombre del indicador <span className="text-red-500">*</span>
                    </Label>
                    <Input
                      id="nombreIndicador-view"
                      value={formData.nombreIndicador}
                      onChange={(e) => handleInputChange('nombreIndicador', e.target.value)}
                      placeholder="Ej: Porcentaje de cobertura educativa"
                      disabled={isReadOnly}
                      className={isReadOnly ? 'bg-gray-50' : ''}
                    />
                  </div>

                  <div>
                    <Label htmlFor="unidadResponsable-view" className="text-sm mb-2 block">
                      Unidad responsable del indicador <span className="text-red-500">*</span>
                    </Label>
                    <Select
                      value={formData.unidadResponsable}
                      onValueChange={(value) => handleInputChange('unidadResponsable', value)}
                      disabled={isReadOnly}
                    >
                      <SelectTrigger id="unidadResponsable-view" className={isReadOnly ? 'bg-gray-50' : ''}>
                        <SelectValue placeholder="Seleccione la unidad responsable" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Dirección de Planeación Educativa">Dirección de Planeación Educativa</SelectItem>
                        <SelectItem value="Dirección de Infraestructura y Equipamiento">Dirección de Infraestructura y Equipamiento</SelectItem>
                        <SelectItem value="Dirección de Desarrollo Institucional">Dirección de Desarrollo Institucional</SelectItem>
                        <SelectItem value="Coordinación de Educación Superior">Coordinación de Educación Superior</SelectItem>
                        <SelectItem value="Coordinación de Educación Media Superior">Coordinación de Educación Media Superior</SelectItem>
                        <SelectItem value="Coordinación de Educación Básica">Coordinación de Educación Básica</SelectItem>
                        <SelectItem value="Subdirección de Evaluación y Control">Subdirección de Evaluación y Control</SelectItem>
                        <SelectItem value="Subdirección de Programación y Presupuesto">Subdirección de Programación y Presupuesto</SelectItem>
                        <SelectItem value="Subdirección de Desarrollo Académico">Subdirección de Desarrollo Académico</SelectItem>
                        <SelectItem value="Unidad de Transparencia y Acceso a la Información">Unidad de Transparencia y Acceso a la Información</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label htmlFor="objetivoIndicador-view" className="text-sm mb-2 block">
                      Objetivo del indicador <span className="text-red-500">*</span>
                    </Label>
                    <Textarea
                      id="objetivoIndicador-view"
                      value={formData.objetivoIndicador}
                      onChange={(e) => handleInputChange('objetivoIndicador', e.target.value)}
                      placeholder="Describe el objetivo que persigue este indicador..."
                      rows={3}
                      disabled={isReadOnly}
                      className={isReadOnly ? 'bg-gray-50' : ''}
                    />
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            {/* Sección 2: Mediciones anteriores */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.1 }}
            >
              <Card>
                <CardHeader className="bg-white border-b border-gray-200">
                  <CardTitle className="text-lg" style={{ color: '#582672', fontWeight: 'bold' }}>
                    2. Mediciones anteriores
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-6 space-y-4">
                  {/* Info box */}
                  <div className="flex gap-3 p-4 rounded-lg border" style={{ borderColor: '#582672', backgroundColor: '#58267210' }}>
                    <Info className="w-5 h-5 flex-shrink-0 mt-0.5" style={{ color: '#582672' }} />
                    <p className="text-sm text-gray-700 leading-relaxed">
                      Este apartado considera información sobre el comportamiento histórico del indicador, es decir, muestra las mediciones que se han obtenido del indicador.
                      <br /><br />
                      Es importante que los valores de las mediciones se acompañen del valor de sus variables, con el objetivo de facilitar la tarea de verificación sobre el cumplimiento de las metas.
                      <br /><br />
                      De manera adicional al presente formato, se pueden enviar los anexos respectivos, donde se expongan los elementos técnicos utilizados en el cálculo de las mediciones.
                    </p>
                  </div>

                  <div>
                    <Label htmlFor="frecuenciaMedicionAnt-view" className="text-sm font-medium text-gray-700">
                      Frecuencia de medición
                    </Label>
                    <Select
                      value={formData.frecuenciaMedicionAnt}
                      onValueChange={(value) => handleInputChange('frecuenciaMedicionAnt', value)}
                      disabled={isReadOnly}
                    >
                      <SelectTrigger id="frecuenciaMedicionAnt-view" className={isReadOnly ? 'bg-gray-50' : ''}>
                        <SelectValue placeholder="Seleccione la frecuencia de medición" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Mensual">Mensual</SelectItem>
                        <SelectItem value="Bimestral">Bimestral</SelectItem>
                        <SelectItem value="Trimestral">Trimestral</SelectItem>
                        <SelectItem value="Cuatrimestral">Cuatrimestral</SelectItem>
                        <SelectItem value="Semestral">Semestral</SelectItem>
                        <SelectItem value="Anual">Anual</SelectItem>
                        <SelectItem value="Bienal">Bienal</SelectItem>
                        <SelectItem value="Trienal">Trienal</SelectItem>
                        <SelectItem value="Quinquenal">Quinquenal</SelectItem>
                        <SelectItem value="Sexenal">Sexenal</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  {/* Medición 1 */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 p-4 rounded-lg border border-gray-200">
                    <div>
                      <Label htmlFor="medicion1-view" className="text-sm font-medium text-gray-700 mb-2 block">
                        Medición 1
                      </Label>
                      <Input
                        id="medicion1-view"
                        value={formData.medicion1}
                        onChange={(e) => handleInputChange('medicion1', e.target.value)}
                        placeholder="Valor de medición"
                        disabled={isReadOnly}
                        className={isReadOnly ? 'bg-gray-50' : ''}
                      />
                    </div>
                    <div>
                      <Label htmlFor="numerador1-view" className="text-sm font-medium text-gray-700 mb-2 block">
                        Numerador 1
                      </Label>
                      <Input
                        id="numerador1-view"
                        value={formData.numerador1}
                        onChange={(e) => handleInputChange('numerador1', e.target.value)}
                        placeholder="Valor del numerador"
                        disabled={isReadOnly}
                        className={isReadOnly ? 'bg-gray-50' : ''}
                      />
                    </div>
                    <div>
                      <Label htmlFor="denominador1-view" className="text-sm font-medium text-gray-700 mb-2 block">
                        Denominador 1
                      </Label>
                      <Input
                        id="denominador1-view"
                        value={formData.denominador1}
                        onChange={(e) => handleInputChange('denominador1', e.target.value)}
                        placeholder="Valor del denominador"
                        disabled={isReadOnly}
                        className={isReadOnly ? 'bg-gray-50' : ''}
                      />
                    </div>
                  </div>

                  {/* Medición 2 */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 p-4 rounded-lg border border-gray-200">
                    <div>
                      <Label htmlFor="medicion2-view" className="text-sm font-medium text-gray-700 mb-2 block">
                        Medición 2
                      </Label>
                      <Input
                        id="medicion2-view"
                        value={formData.medicion2}
                        onChange={(e) => handleInputChange('medicion2', e.target.value)}
                        placeholder="Valor de medición"
                        disabled={isReadOnly}
                        className={isReadOnly ? 'bg-gray-50' : ''}
                      />
                    </div>
                    <div>
                      <Label htmlFor="numerador2-view" className="text-sm font-medium text-gray-700 mb-2 block">
                        Numerador 2
                      </Label>
                      <Input
                        id="numerador2-view"
                        value={formData.numerador2}
                        onChange={(e) => handleInputChange('numerador2', e.target.value)}
                        placeholder="Valor del numerador"
                        disabled={isReadOnly}
                        className={isReadOnly ? 'bg-gray-50' : ''}
                      />
                    </div>
                    <div>
                      <Label htmlFor="denominador2-view" className="text-sm font-medium text-gray-700 mb-2 block">
                        Denominador 2
                      </Label>
                      <Input
                        id="denominador2-view"
                        value={formData.denominador2}
                        onChange={(e) => handleInputChange('denominador2', e.target.value)}
                        placeholder="Valor del denominador"
                        disabled={isReadOnly}
                        className={isReadOnly ? 'bg-gray-50' : ''}
                      />
                    </div>
                  </div>

                  {/* Medición 3 */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 p-4 rounded-lg border border-gray-200">
                    <div>
                      <Label htmlFor="medicion3-view" className="text-sm font-medium text-gray-700 mb-2 block">
                        Medición 3
                      </Label>
                      <Input
                        id="medicion3-view"
                        value={formData.medicion3}
                        onChange={(e) => handleInputChange('medicion3', e.target.value)}
                        placeholder="Valor de medición"
                        disabled={isReadOnly}
                        className={isReadOnly ? 'bg-gray-50' : ''}
                      />
                    </div>
                    <div>
                      <Label htmlFor="numerador3-view" className="text-sm font-medium text-gray-700 mb-2 block">
                        Numerador 3
                      </Label>
                      <Input
                        id="numerador3-view"
                        value={formData.numerador3}
                        onChange={(e) => handleInputChange('numerador3', e.target.value)}
                        placeholder="Valor del numerador"
                        disabled={isReadOnly}
                        className={isReadOnly ? 'bg-gray-50' : ''}
                      />
                    </div>
                    <div>
                      <Label htmlFor="denominador3-view" className="text-sm font-medium text-gray-700 mb-2 block">
                        Denominador 3
                      </Label>
                      <Input
                        id="denominador3-view"
                        value={formData.denominador3}
                        onChange={(e) => handleInputChange('denominador3', e.target.value)}
                        placeholder="Valor del denominador"
                        disabled={isReadOnly}
                        className={isReadOnly ? 'bg-gray-50' : ''}
                      />
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="observacionesMediciones-view" className="text-sm font-medium text-gray-700 mb-2 block">
                      Observaciones
                    </Label>
                    <Textarea
                      id="observacionesMediciones-view"
                      value={formData.observacionesMediciones}
                      onChange={(e) => handleInputChange('observacionesMediciones', e.target.value)}
                      placeholder="Registre aquí las observaciones o justificaciones sobre las mediciones..."
                      rows={4}
                      disabled={isReadOnly}
                      className={isReadOnly ? 'bg-gray-50' : ''}
                    />
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            {/* Sección 3: Ficha individual */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.2 }}
            >
              <Card>
                <CardHeader className="bg-white border-b border-gray-200">
                  <CardTitle className="text-lg" style={{ color: '#582672', fontWeight: 'bold' }}>
                    3. Ficha individual
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-6 space-y-4">
                  {/* Info box */}
                  <div className="flex gap-3 p-4 rounded-lg border" style={{ borderColor: '#582672', backgroundColor: '#58267210' }}>
                    <Info className="w-5 h-5 flex-shrink-0 mt-0.5" style={{ color: '#582672' }} />
                    <p className="text-sm text-gray-700 leading-relaxed">
                      Esta información deberá ser llenada para cada variable que compone el indicador de acuerdo con su método de cálculo. En la presente ficha se consideran únicamente dos variables, no obstante, en el caso que el indicador se componga de más de dos variables, se deben añadir las casillas con la información correspondiente para las variables adicionales.
                      <br /><br />
                      *Para mayor detalle sobre los criterios técnicos que deben considerarse en cada campo puede consultarse la Guía para el Diseño de Indicadores Estratégicos, disponible en: <a href="https://www.gob.mx/cms/uploads/attachment/file/154446/Guia_Indicadores.pdf" target="_blank" rel="noopener noreferrer" className="underline hover:opacity-80" style={{ color: '#691B32' }}>https://www.gob.mx/cms/uploads/attachment/file/154446/Guia_Indicadores.pdf</a>
                    </p>
                  </div>

                  {/* Definición */}
                  <div>
                    <Label htmlFor="definicionIndicador-view" className="text-sm mb-2 block">
                      Definición <span className="text-red-500">*</span>
                    </Label>
                    <Textarea
                      id="definicionIndicador-view"
                      value={formData.definicionIndicador}
                      onChange={(e) => handleInputChange('definicionIndicador', e.target.value)}
                      placeholder="Definición del indicador..."
                      rows={3}
                      disabled={isReadOnly}
                      className={isReadOnly ? 'bg-gray-50' : ''}
                    />
                  </div>

                  {/* Metodología de cálculo */}
                  <div>
                    <Label htmlFor="metodologiaCalculo-view" className="text-sm mb-2 block">
                      Metodología de cálculo <span className="text-red-500">*</span>
                    </Label>
                    <Input
                      id="metodologiaCalculo-view"
                      value={formData.metodologiaCalculo}
                      onChange={(e) => handleInputChange('metodologiaCalculo', e.target.value)}
                      placeholder="Fórmula o método de cálculo..."
                      disabled={isReadOnly}
                      className={isReadOnly ? 'bg-gray-50' : ''}
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {/* Unidad de medida */}
                    <div>
                      <Label htmlFor="unidadMedidaFicha-view" className="text-sm mb-2 block">
                        Unidad de medida <span className="text-red-500">*</span>
                      </Label>
                      <Input
                        id="unidadMedidaFicha-view"
                        value={formData.unidadMedidaFicha}
                        onChange={(e) => handleInputChange('unidadMedidaFicha', e.target.value)}
                        placeholder="Ej: Porcentaje, Número, etc."
                        disabled={isReadOnly}
                        className={isReadOnly ? 'bg-gray-50' : ''}
                      />
                    </div>

                    {/* Frecuencia de medición */}
                    <div>
                      <Label htmlFor="frecuenciaMedicionFicha-view" className="text-sm mb-2 block">
                        Frecuencia de medición <span className="text-red-500">*</span>
                      </Label>
                      <Select
                        value={formData.frecuenciaMedicionFicha}
                        onValueChange={(value) => handleInputChange('frecuenciaMedicionFicha', value)}
                        disabled={isReadOnly}
                      >
                        <SelectTrigger id="frecuenciaMedicionFicha-view" className={isReadOnly ? 'bg-gray-50' : ''}>
                          <SelectValue placeholder="Seleccione la frecuencia" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="Mensual">Mensual</SelectItem>
                          <SelectItem value="Bimestral">Bimestral</SelectItem>
                          <SelectItem value="Trimestral">Trimestral</SelectItem>
                          <SelectItem value="Cuatrimestral">Cuatrimestral</SelectItem>
                          <SelectItem value="Semestral">Semestral</SelectItem>
                          <SelectItem value="Anual">Anual</SelectItem>
                          <SelectItem value="Bienal">Bienal</SelectItem>
                          <SelectItem value="Trienal">Trienal</SelectItem>
                          <SelectItem value="Quinquenal">Quinquenal</SelectItem>
                          <SelectItem value="Sexenal">Sexenal</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {/* Dimensión a medir */}
                    <div>
                      <Label htmlFor="dimensionMedir-view" className="text-sm mb-2 block">
                        Dimensión a medir <span className="text-red-500">*</span>
                      </Label>
                      <Select
                        value={formData.dimensionMedir}
                        onValueChange={(value) => handleInputChange('dimensionMedir', value)}
                        disabled={isReadOnly}
                      >
                        <SelectTrigger id="dimensionMedir-view" className={isReadOnly ? 'bg-gray-50' : ''}>
                          <SelectValue placeholder="Seleccione la dimensión" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="Eficacia">Eficacia</SelectItem>
                          <SelectItem value="Eficiencia">Eficiencia</SelectItem>
                          <SelectItem value="Calidad">Calidad</SelectItem>
                          <SelectItem value="Economía">Economía</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    {/* Tipo de indicador */}
                    <div>
                      <Label className="text-sm mb-3 block">
                        Tipo de indicador <span className="text-red-500">*</span>
                      </Label>
                      <RadioGroup
                        value={formData.tipoIndicador}
                        onValueChange={(value) => handleInputChange('tipoIndicador', value)}
                        disabled={isReadOnly}
                        className="flex gap-6"
                      >
                        <div className="flex items-center space-x-2">
                          <RadioGroupItem value="Estratégico" id="tipo-estrategico-view" disabled={isReadOnly} />
                          <Label htmlFor="tipo-estrategico-view" className="font-normal cursor-pointer">
                            Estratégico
                          </Label>
                        </div>
                        <div className="flex items-center space-x-2">
                          <RadioGroupItem value="Gestión" id="tipo-gestion-view" disabled={isReadOnly} />
                          <Label htmlFor="tipo-gestion-view" className="font-normal cursor-pointer">
                            Gestión
                          </Label>
                        </div>
                      </RadioGroup>
                    </div>
                  </div>

                  {/* Medios de verificación */}
                  <div>
                    <Label htmlFor="mediosVerificacion-view" className="text-sm mb-2 block">
                      Medios de verificación <span className="text-red-500">*</span>
                    </Label>
                    <Textarea
                      id="mediosVerificacion-view"
                      value={formData.mediosVerificacion}
                      onChange={(e) => handleInputChange('mediosVerificacion', e.target.value)}
                      placeholder="Especifique las fuentes de información..."
                      rows={3}
                      disabled={isReadOnly}
                      className={isReadOnly ? 'bg-gray-50' : ''}
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {/* Sentido del indicador */}
                    <div>
                      <Label className="text-sm mb-3 block">
                        Sentido del indicador <span className="text-red-500">*</span>
                      </Label>
                      <RadioGroup
                        value={formData.sentido}
                        onValueChange={(value) => handleInputChange('sentido', value)}
                        disabled={isReadOnly}
                        className="flex gap-6"
                      >
                        <div className="flex items-center space-x-2">
                          <RadioGroupItem value="Ascendente" id="sentido-ascendente-view" disabled={isReadOnly} />
                          <Label htmlFor="sentido-ascendente-view" className="font-normal cursor-pointer">
                            Ascendente
                          </Label>
                        </div>
                        <div className="flex items-center space-x-2">
                          <RadioGroupItem value="Descendente" id="sentido-descendente-view" disabled={isReadOnly} />
                          <Label htmlFor="sentido-descendente-view" className="font-normal cursor-pointer">
                            Descendente
                          </Label>
                        </div>
                      </RadioGroup>
                    </div>

                    {/* Tipo de valor de la meta */}
                    <div>
                      <Label className="text-sm mb-3 block">
                        Tipo de valor de la meta <span className="text-red-500">*</span>
                      </Label>
                      <RadioGroup
                        value={formData.tipoValorMeta}
                        onValueChange={(value) => handleInputChange('tipoValorMeta', value)}
                        disabled={isReadOnly}
                        className="flex gap-6"
                      >
                        <div className="flex items-center space-x-2">
                          <RadioGroupItem value="Absoluto" id="tipoValor-absoluto-view" disabled={isReadOnly} />
                          <Label htmlFor="tipoValor-absoluto-view" className="font-normal cursor-pointer">
                            Absoluto
                          </Label>
                        </div>
                        <div className="flex items-center space-x-2">
                          <RadioGroupItem value="Relativo" id="tipoValor-relativo-view" disabled={isReadOnly} />
                          <Label htmlFor="tipoValor-relativo-view" className="font-normal cursor-pointer">
                            Relativo
                          </Label>
                        </div>
                      </RadioGroup>
                    </div>
                  </div>

                  {/* Línea Base */}
                  <div className="mt-6">
                    <h4 className="text-base font-semibold mb-3" style={{ color: '#582672' }}>
                      Línea base
                    </h4>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div>
                        <Label htmlFor="lineaBaseValor-view" className="text-sm mb-2 block">
                          Valor <span className="text-red-500">*</span>
                        </Label>
                        <Input
                          id="lineaBaseValor-view"
                          value={formData.lineaBaseValor || ''}
                          onChange={(e) => handleInputChange('lineaBaseValor', e.target.value)}
                          placeholder="Valor..."
                          disabled={isReadOnly}
                          className={isReadOnly ? 'bg-gray-50' : ''}
                        />
                      </div>
                      <div>
                        <Label htmlFor="lineaBaseAnio-view" className="text-sm mb-2 block">
                          Año <span className="text-red-500">*</span>
                        </Label>
                        <Input
                          id="lineaBaseAnio-view"
                          value={formData.lineaBaseAnio || ''}
                          onChange={(e) => handleInputChange('lineaBaseAnio', e.target.value)}
                          placeholder="Año..."
                          disabled={isReadOnly}
                          className={isReadOnly ? 'bg-gray-50' : ''}
                        />
                      </div>
                      <div>
                        <Label htmlFor="lineaBasePeriodo-view" className="text-sm mb-2 block">
                          Periodo específico <span className="text-red-500">*</span>
                        </Label>
                        <Input
                          id="lineaBasePeriodo-view"
                          value={formData.lineaBasePeriodo || ''}
                          onChange={(e) => handleInputChange('lineaBasePeriodo', e.target.value)}
                          placeholder="Periodo..."
                          disabled={isReadOnly}
                          className={isReadOnly ? 'bg-gray-50' : ''}
                        />
                      </div>
                    </div>
                  </div>

                  {/* Meta Anual */}
                  <div className="mt-6">
                    <h4 className="text-base font-semibold mb-3" style={{ color: '#582672' }}>
                      Meta anual
                    </h4>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div>
                        <Label htmlFor="metaAnualValor-view" className="text-sm mb-2 block">
                          Valor <span className="text-red-500">*</span>
                        </Label>
                        <Input
                          id="metaAnualValor-view"
                          value={formData.metaAnualValor || ''}
                          onChange={(e) => handleInputChange('metaAnualValor', e.target.value)}
                          placeholder="Valor..."
                          disabled={isReadOnly}
                          className={isReadOnly ? 'bg-gray-50' : ''}
                        />
                      </div>
                      <div>
                        <Label htmlFor="metaAnualAnio-view" className="text-sm mb-2 block">
                          Año <span className="text-red-500">*</span>
                        </Label>
                        <Input
                          id="metaAnualAnio-view"
                          value={formData.metaAnualAnio || ''}
                          onChange={(e) => handleInputChange('metaAnualAnio', e.target.value)}
                          placeholder="Año..."
                          disabled={isReadOnly}
                          className={isReadOnly ? 'bg-gray-50' : ''}
                        />
                      </div>
                      <div>
                        <Label htmlFor="metaAnualPeriodo-view" className="text-sm mb-2 block">
                          Periodo de cumplimiento de la meta <span className="text-red-500">*</span>
                        </Label>
                        <Input
                          id="metaAnualPeriodo-view"
                          value={formData.metaAnualPeriodo || ''}
                          onChange={(e) => handleInputChange('metaAnualPeriodo', e.target.value)}
                          placeholder="Periodo..."
                          disabled={isReadOnly}
                          className={isReadOnly ? 'bg-gray-50' : ''}
                        />
                      </div>
                    </div>
                  </div>

                  {/* Características de las variables */}
                  <div className="mt-6">
                    <h4 className="text-base font-semibold mb-4" style={{ color: '#582672' }}>
                      Características de las variables del indicador
                    </h4>
                    
                    {/* Variable 1 */}
                    <div className="p-4 rounded-lg mb-4" style={{ backgroundColor: '#D0B78810' }}>
                      <h5 className="text-sm font-semibold mb-3" style={{ color: '#582672' }}>
                        Variable 1
                      </h5>
                      <div className="space-y-4">
                        <div>
                          <Label htmlFor="variable1Nombre-view" className="text-sm mb-2 block">
                            Nombre de la variable 1 <span className="text-red-500">*</span>
                          </Label>
                          <Input
                            id="variable1Nombre-view"
                            value={formData.variable1Nombre || ''}
                            onChange={(e) => handleInputChange('variable1Nombre', e.target.value)}
                            placeholder="Nombre de la variable..."
                            disabled={isReadOnly}
                            className={isReadOnly ? 'bg-gray-50' : ''}
                          />
                        </div>
                        <div>
                          <Label htmlFor="variable1Descripcion-view" className="text-sm mb-2 block">
                            Descripción de la variable 1 <span className="text-red-500">*</span>
                          </Label>
                          <Textarea
                            id="variable1Descripcion-view"
                            value={formData.variable1Descripcion || ''}
                            onChange={(e) => handleInputChange('variable1Descripcion', e.target.value)}
                            placeholder="Descripción..."
                            rows={3}
                            disabled={isReadOnly}
                            className={isReadOnly ? 'bg-gray-50' : ''}
                          />
                        </div>
                        <div>
                          <Label htmlFor="variable1FuenteInfo-view" className="text-sm mb-2 block">
                            Fuente de Información (Medio de verificación) de la variable 1 <span className="text-red-500">*</span>
                          </Label>
                          <Input
                            id="variable1FuenteInfo-view"
                            value={formData.variable1FuenteInfo || ''}
                            onChange={(e) => handleInputChange('variable1FuenteInfo', e.target.value)}
                            placeholder="Fuente de información..."
                            disabled={isReadOnly}
                            className={isReadOnly ? 'bg-gray-50' : ''}
                          />
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                          <div>
                            <Label htmlFor="variable1UnidadMedida-view" className="text-sm mb-2 block">
                              Unidad de Medida de la variable 1 <span className="text-red-500">*</span>
                            </Label>
                            <Input
                              id="variable1UnidadMedida-view"
                              value={formData.variable1UnidadMedida || ''}
                              onChange={(e) => handleInputChange('variable1UnidadMedida', e.target.value)}
                              placeholder="Unidad..."
                              disabled={isReadOnly}
                              className={isReadOnly ? 'bg-gray-50' : ''}
                            />
                          </div>
                          <div>
                            <Label htmlFor="variable1Frecuencia-view" className="text-sm mb-2 block">
                              Frecuencia de medición de la variable 1 <span className="text-red-500">*</span>
                            </Label>
                            <Select
                              value={formData.variable1Frecuencia || ''}
                              onValueChange={(value) => handleInputChange('variable1Frecuencia', value)}
                              disabled={isReadOnly}
                            >
                              <SelectTrigger id="variable1Frecuencia-view" className={isReadOnly ? 'bg-gray-50' : ''}>
                                <SelectValue placeholder="Frecuencia..." />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="Mensual">Mensual</SelectItem>
                                <SelectItem value="Bimestral">Bimestral</SelectItem>
                                <SelectItem value="Trimestral">Trimestral</SelectItem>
                                <SelectItem value="Cuatrimestral">Cuatrimestral</SelectItem>
                                <SelectItem value="Semestral">Semestral</SelectItem>
                                <SelectItem value="Anual">Anual</SelectItem>
                              </SelectContent>
                            </Select>
                          </div>
                          <div>
                            <Label htmlFor="variable1MetodoRecopilacion-view" className="text-sm mb-2 block">
                              Método de recopilación de datos de la variable 1 <span className="text-red-500">*</span>
                            </Label>
                            <Input
                              id="variable1MetodoRecopilacion-view"
                              value={formData.variable1MetodoRecopilacion || ''}
                              onChange={(e) => handleInputChange('variable1MetodoRecopilacion', e.target.value)}
                              placeholder="Método..."
                              disabled={isReadOnly}
                              className={isReadOnly ? 'bg-gray-50' : ''}
                            />
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Variable 2 */}
                    <div className="p-4 rounded-lg" style={{ backgroundColor: '#D0B78810' }}>
                      <h5 className="text-sm font-semibold mb-3" style={{ color: '#582672' }}>
                        Variable 2
                      </h5>
                      <div className="space-y-4">
                        <div>
                          <Label htmlFor="variable2Nombre-view" className="text-sm mb-2 block">
                            Nombre de la variable 2 <span className="text-red-500">*</span>
                          </Label>
                          <Input
                            id="variable2Nombre-view"
                            value={formData.variable2Nombre || ''}
                            onChange={(e) => handleInputChange('variable2Nombre', e.target.value)}
                            placeholder="Nombre de la variable..."
                            disabled={isReadOnly}
                            className={isReadOnly ? 'bg-gray-50' : ''}
                          />
                        </div>
                        <div>
                          <Label htmlFor="variable2Descripcion-view" className="text-sm mb-2 block">
                            Descripción de la variable 2 <span className="text-red-500">*</span>
                          </Label>
                          <Textarea
                            id="variable2Descripcion-view"
                            value={formData.variable2Descripcion || ''}
                            onChange={(e) => handleInputChange('variable2Descripcion', e.target.value)}
                            placeholder="Descripción..."
                            rows={3}
                            disabled={isReadOnly}
                            className={isReadOnly ? 'bg-gray-50' : ''}
                          />
                        </div>
                        <div>
                          <Label htmlFor="variable2FuenteInfo-view" className="text-sm mb-2 block">
                            Fuente de Información (Medio de verificación) de la variable 2 <span className="text-red-500">*</span>
                          </Label>
                          <Input
                            id="variable2FuenteInfo-view"
                            value={formData.variable2FuenteInfo || ''}
                            onChange={(e) => handleInputChange('variable2FuenteInfo', e.target.value)}
                            placeholder="Fuente de información..."
                            disabled={isReadOnly}
                            className={isReadOnly ? 'bg-gray-50' : ''}
                          />
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                          <div>
                            <Label htmlFor="variable2UnidadMedida-view" className="text-sm mb-2 block">
                              Unidad de Medida de la variable 2 <span className="text-red-500">*</span>
                            </Label>
                            <Input
                              id="variable2UnidadMedida-view"
                              value={formData.variable2UnidadMedida || ''}
                              onChange={(e) => handleInputChange('variable2UnidadMedida', e.target.value)}
                              placeholder="Unidad..."
                              disabled={isReadOnly}
                              className={isReadOnly ? 'bg-gray-50' : ''}
                            />
                          </div>
                          <div>
                            <Label htmlFor="variable2Frecuencia-view" className="text-sm mb-2 block">
                              Frecuencia de medición de la variable 2 <span className="text-red-500">*</span>
                            </Label>
                            <Select
                              value={formData.variable2Frecuencia || ''}
                              onValueChange={(value) => handleInputChange('variable2Frecuencia', value)}
                              disabled={isReadOnly}
                            >
                              <SelectTrigger id="variable2Frecuencia-view" className={isReadOnly ? 'bg-gray-50' : ''}>
                                <SelectValue placeholder="Frecuencia..." />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="Mensual">Mensual</SelectItem>
                                <SelectItem value="Bimestral">Bimestral</SelectItem>
                                <SelectItem value="Trimestral">Trimestral</SelectItem>
                                <SelectItem value="Cuatrimestral">Cuatrimestral</SelectItem>
                                <SelectItem value="Semestral">Semestral</SelectItem>
                                <SelectItem value="Anual">Anual</SelectItem>
                              </SelectContent>
                            </Select>
                          </div>
                          <div>
                            <Label htmlFor="variable2MetodoRecopilacion-view" className="text-sm mb-2 block">
                              Método de recopilación de datos de la variable 2 <span className="text-red-500">*</span>
                            </Label>
                            <Input
                              id="variable2MetodoRecopilacion-view"
                              value={formData.variable2MetodoRecopilacion || ''}
                              onChange={(e) => handleInputChange('variable2MetodoRecopilacion', e.target.value)}
                              placeholder="Método..."
                              disabled={isReadOnly}
                              className={isReadOnly ? 'bg-gray-50' : ''}
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            {/* Sección 4: Responsable del indicador */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.3 }}
            >
              <Card>
                <CardHeader className="bg-white border-b border-gray-200">
                  <CardTitle className="text-lg" style={{ color: '#582672', fontWeight: 'bold' }}>
                    4. Responsable del indicador
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-6 space-y-4">
                  <div>
                    <Label htmlFor="nombreResponsable-view" className="text-sm mb-2 block">
                      Nombre del responsable de la información del indicador <span className="text-red-500">*</span>
                    </Label>
                    <Input
                      id="nombreResponsable-view"
                      value={formData.nombreResponsable || ''}
                      onChange={(e) => handleInputChange('nombreResponsable', e.target.value)}
                      placeholder="Nombre completo del responsable"
                      disabled={isReadOnly}
                      className={isReadOnly ? 'bg-gray-50' : ''}
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="areaResponsable-view" className="text-sm mb-2 block">
                        Área <span className="text-red-500">*</span>
                      </Label>
                      <Input
                        id="areaResponsable-view"
                        value={formData.areaResponsable || ''}
                        onChange={(e) => handleInputChange('areaResponsable', e.target.value)}
                        placeholder="Área o departamento"
                        disabled={isReadOnly}
                        className={isReadOnly ? 'bg-gray-50' : ''}
                      />
                    </div>

                    <div>
                      <Label htmlFor="puestoResponsable-view" className="text-sm mb-2 block">
                        Puesto <span className="text-red-500">*</span>
                      </Label>
                      <Input
                        id="puestoResponsable-view"
                        value={formData.puestoResponsable || ''}
                        onChange={(e) => handleInputChange('puestoResponsable', e.target.value)}
                        placeholder="Puesto o cargo"
                        disabled={isReadOnly}
                        className={isReadOnly ? 'bg-gray-50' : ''}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="correoResponsable-view" className="text-sm mb-2 block">
                        Correo electrónico <span className="text-red-500">*</span>
                      </Label>
                      <Input
                        id="correoResponsable-view"
                        type="email"
                        value={formData.correoResponsable || ''}
                        onChange={(e) => handleInputChange('correoResponsable', e.target.value)}
                        placeholder="correo@ejemplo.com"
                        disabled={isReadOnly}
                        className={isReadOnly ? 'bg-gray-50' : ''}
                      />
                    </div>

                    <div>
                      <Label htmlFor="telefonoResponsable-view" className="text-sm mb-2 block">
                        Teléfono <span className="text-red-500">*</span>
                      </Label>
                      <Input
                        id="telefonoResponsable-view"
                        type="tel"
                        value={formData.telefonoResponsable || ''}
                        onChange={(e) => handleInputChange('telefonoResponsable', e.target.value)}
                        placeholder="(000) 000-0000"
                        disabled={isReadOnly}
                        className={isReadOnly ? 'bg-gray-50' : ''}
                      />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </>
        )}


        {/* Botones de acción */}
        {!isReadOnly && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: currentMode === 'create' ? 0.3 : 0.5 }}
            className="flex gap-4 justify-between"
          >
            {/* Botón de eliminar - solo en modo edit cuando viene de view */}
            {currentMode !== 'create' && (
              <Button
                variant="outline"
                onClick={() => setShowDeleteDialog(true)}
                style={{ borderColor: '#EA8118', color: '#EA8118' }}
                className="hover:bg-red-50"
              >
                <Trash2 className="w-4 h-4 mr-2" />
                Eliminar indicador
              </Button>
            )}

            {/* Botones de guardar */}
            <div className="flex gap-4 ml-auto">
              <Button variant="outline" onClick={handleGuardarBorrador}>
                <Save className="w-4 h-4 mr-2" />
                Guardar borrador
              </Button>
              <Button
                onClick={handleGuardarYRegresar}
                style={{ backgroundColor: '#691B32' }}
                className="hover:opacity-90"
              >
                <CheckCircle className="w-4 h-4 mr-2" />
                Guardar y solicitar revisión
              </Button>
            </div>
          </motion.div>
        )}

        {/* Botones de admin - Solo para indicadores En revisión u Observados */}
        {isAdmin && (estatusIndicador === 'En revisión' || estatusIndicador === 'Observado') && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.3 }}
            className="flex gap-4 justify-end mt-8"
          >
            <Button
              variant="ghost"
              onClick={() => setShowObservacionesModal(true)}
              style={{ backgroundColor: '#F3F4F6', color: '#691B32' }}
              className="hover:bg-gray-300"
            >
              <AlertTriangle className="w-4 h-4 mr-2" />
              Hacer observaciones
            </Button>
            <Button
              onClick={handleValidarIndicador}
              style={{ backgroundColor: '#691B32' }}
              className="hover:opacity-90"
            >
              <CheckCircle className="w-4 h-4 mr-2" />
              Validar indicador
            </Button>
          </motion.div>
        )}

      </div>

      {/* Dialog de confirmación de eliminación */}
      <AlertDialog open={showDeleteDialog} onOpenChange={setShowDeleteDialog}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle style={{ color: '#691B32' }}>
              Solicitar eliminación de indicador
            </AlertDialogTitle>
            <AlertDialogDescription asChild>
              <div className="space-y-3">
                <p>
                  Estás a punto de <strong>solicitar la eliminación</strong> de este indicador.
                </p>
                <p className="text-sm" style={{ color: '#EA8118' }}>
                  <strong>Importante:</strong> Esta acción no eliminará el indicador de forma inmediata. 
                  Se enviará una solicitud de eliminación que deberá ser aprobada por el administrador del sistema.
                </p>
                <p className="text-sm text-gray-600">
                  Mientras tanto, el indicador permanecerá visible con un estado de "Eliminación pendiente" 
                  hasta que el administrador revise y apruebe tu solicitud.
                </p>
              </div>
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancelar</AlertDialogCancel>
            <AlertDialogAction
              onClick={handleConfirmarEliminacion}
              style={{ backgroundColor: '#EA8118' }}
              className="hover:opacity-90"
            >
              Confirmar solicitud
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      {/* Dialog de observaciones del administrador */}
      <Dialog open={showObservacionesModal} onOpenChange={setShowObservacionesModal}>
        <DialogContent className="sm:max-w-[600px]">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2" style={{ color: '#EA8118' }}>
              <AlertTriangle className="w-5 h-5" />
              Agregar observaciones al indicador
            </DialogTitle>
            <DialogDescription>
              Describe las correcciones que debe realizar la dependencia en este indicador.
            </DialogDescription>
          </DialogHeader>
          
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="observacion" className="text-sm font-medium">
                Observaciones <span className="text-red-500">*</span>
              </Label>
              <Textarea
                id="observacion"
                placeholder="Escribe las correcciones necesarias, especifica los campos que requieren modificación y proporciona orientación clara sobre cómo realizar las correcciones..."
                value={observacionText}
                onChange={(e) => setObservacionText(e.target.value)}
                rows={8}
                className="resize-none"
              />
              <p className="text-xs text-gray-500">
                Mínimo 20 caracteres. Sé específico y claro en tus observaciones.
              </p>
            </div>

            <div className="p-3 rounded-lg" style={{ backgroundColor: '#EA811815' }}>
              <p className="text-sm text-gray-700">
                <strong>Nota:</strong> Al enviar estas observaciones, el indicador cambiará a estado "Observado" 
                y la dependencia deberá realizar las correcciones necesarias antes de volver a enviarlo a revisión.
              </p>
            </div>
          </div>

          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => {
                setShowObservacionesModal(false);
                setObservacionText('');
              }}
            >
              Cancelar
            </Button>
            <Button
              onClick={handleEnviarObservaciones}
              disabled={observacionText.length < 20}
              style={{ backgroundColor: '#EA8118', color: 'white' }}
              className="hover:opacity-90"
            >
              <AlertTriangle className="w-4 h-4 mr-2" />
              Enviar observaciones
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
