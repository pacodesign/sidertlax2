import { useState } from 'react';
import { ArrowLeft, FileText, Search, Filter, ChevronRight, Building2 } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Input } from './ui/input';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from './ui/table';
import { motion } from 'motion/react';
import { EnlaceCargaFiSeG } from './EnlaceCargaFiSeG';

interface AdminFiSeGModuleProps {
  onClose: () => void;
  dependencies: Array<{
    id: string;
    name: string;
  }>;
}

interface DependenciaData {
  id: string;
  nombre: string;
  programasPresupuestarios: number;
  unidadesResponsables: number;
  indicadoresRegistrados: number;
}

export function AdminFiSeGModule({ onClose, dependencies }: AdminFiSeGModuleProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedDependencia, setSelectedDependencia] = useState<DependenciaData | null>(null);

  // Generar datos de dependencias con información aleatoria
  const dependenciasData: DependenciaData[] = dependencies.map(dep => ({
    id: dep.id,
    nombre: dep.name,
    programasPresupuestarios: Math.floor(Math.random() * 15) + 5, // 5-19 programas
    unidadesResponsables: Math.floor(Math.random() * 8) + 3, // 3-10 unidades
    indicadoresRegistrados: Math.floor(Math.random() * 25) + 10, // 10-34 indicadores
  }));

  // Filtrar dependencias
  const filteredDependencias = dependenciasData.filter(dep =>
    dep.nombre.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Calcular totales
  const totalProgramas = dependenciasData.reduce((sum, dep) => sum + dep.programasPresupuestarios, 0);
  const totalUnidades = dependenciasData.reduce((sum, dep) => sum + dep.unidadesResponsables, 0);
  const totalIndicadores = dependenciasData.reduce((sum, dep) => sum + dep.indicadoresRegistrados, 0);

  // Si hay una dependencia seleccionada, mostrar la vista de enlace
  if (selectedDependencia) {
    return (
      <EnlaceCargaFiSeG
        onBack={() => setSelectedDependencia(null)}
        dependencia={selectedDependencia.nombre}
        isAdmin={true}
      />
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="container mx-auto px-6 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Button
                variant="ghost"
                size="sm"
                onClick={onClose}
                className="hover:bg-gray-100"
              >
                <ArrowLeft className="w-5 h-5" />
              </Button>
              <div>
                <h1 className="text-3xl" style={{ color: '#582672', fontWeight: 'bold' }}>
                  Instrumentos de Diseño y de Seguimiento
                </h1>
                <p className="text-sm text-gray-600 mt-1">
                  Gestión de fichas técnicas de indicadores administrativos por dependencia
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-6 py-8">
        {/* Estadísticas */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
          >
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-lg flex items-center justify-center" style={{ backgroundColor: '#691B3215' }}>
                    <Building2 className="w-6 h-6" style={{ color: '#691B32' }} />
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Dependencias</p>
                    <p className="text-3xl" style={{ fontWeight: 'bold' }}>{dependencies.length}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.1 }}
          >
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-lg flex items-center justify-center" style={{ backgroundColor: '#58267215' }}>
                    <FileText className="w-6 h-6" style={{ color: '#582672' }} />
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Programas Presupuestarios</p>
                    <p className="text-3xl" style={{ fontWeight: 'bold', color: '#582672' }}>{totalProgramas}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.2 }}
          >
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-lg flex items-center justify-center" style={{ backgroundColor: '#A1224215' }}>
                    <Building2 className="w-6 h-6" style={{ color: '#A12242' }} />
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Unidades Responsables</p>
                    <p className="text-3xl" style={{ fontWeight: 'bold', color: '#A12242' }}>{totalUnidades}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.3 }}
          >
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-lg flex items-center justify-center" style={{ backgroundColor: '#6B728015' }}>
                    <FileText className="w-6 h-6" style={{ color: '#6B7280' }} />
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Indicadores Totales</p>
                    <p className="text-3xl" style={{ fontWeight: 'bold', color: '#6B7280' }}>{totalIndicadores}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>

        {/* Buscador */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          <Card className="mb-6">
            <CardHeader>
              <CardTitle className="flex items-center gap-2" style={{ color: '#582672' }}>
                <Filter className="w-5 h-5" />
                Buscar dependencia
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                <Input
                  placeholder="Buscar por nombre de dependencia..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Tabla de dependencias */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <Card>
            <CardHeader>
              <CardTitle style={{ color: '#582672' }}>
                Dependencias del Gobierno de Tlaxcala ({filteredDependencias.length})
              </CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="w-[400px]">Nombre de la Dependencia</TableHead>
                    <TableHead className="w-[180px] text-center">Programas Presupuestarios</TableHead>
                    <TableHead className="w-[180px] text-center">Unidades Responsables</TableHead>
                    <TableHead className="w-[180px] text-center">Indicadores Registrados</TableHead>
                    <TableHead className="w-[80px]"></TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredDependencias.map((dependencia, index) => (
                    <motion.tr
                      key={dependencia.id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.3, delay: index * 0.03 }}
                      onClick={() => setSelectedDependencia(dependencia)}
                      className="hover:bg-gray-50 transition-colors cursor-pointer"
                    >
                      <TableCell>
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-lg flex items-center justify-center" style={{ backgroundColor: '#691B3215' }}>
                            <Building2 className="w-5 h-5" style={{ color: '#691B32' }} />
                          </div>
                          <div>
                            <p className="text-sm" style={{ fontWeight: 'bold' }}>
                              {dependencia.nombre}
                            </p>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell className="text-center">
                        <div className="flex items-center justify-center">
                          <Badge
                            variant="outline"
                            style={{
                              backgroundColor: '#58267215',
                              color: '#582672',
                              borderColor: '#582672',
                              fontSize: '14px',
                              fontWeight: 'bold',
                              padding: '6px 12px',
                            }}
                          >
                            {dependencia.programasPresupuestarios}
                          </Badge>
                        </div>
                      </TableCell>
                      <TableCell className="text-center">
                        <div className="flex items-center justify-center">
                          <Badge
                            variant="outline"
                            style={{
                              backgroundColor: '#A1224215',
                              color: '#A12242',
                              borderColor: '#A12242',
                              fontSize: '14px',
                              fontWeight: 'bold',
                              padding: '6px 12px',
                            }}
                          >
                            {dependencia.unidadesResponsables}
                          </Badge>
                        </div>
                      </TableCell>
                      <TableCell className="text-center">
                        <div className="flex items-center justify-center">
                          <Badge
                            variant="outline"
                            style={{
                              backgroundColor: '#D0B78815',
                              color: '#8B7355',
                              borderColor: '#D0B788',
                              fontSize: '14px',
                              fontWeight: 'bold',
                              padding: '6px 12px',
                            }}
                          >
                            {dependencia.indicadoresRegistrados}
                          </Badge>
                        </div>
                      </TableCell>
                      <TableCell>
                        <ChevronRight className="w-5 h-5 text-gray-400" />
                      </TableCell>
                    </motion.tr>
                  ))}
                </TableBody>
              </Table>

              {filteredDependencias.length === 0 && (
                <div className="text-center py-12">
                  <div className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4" style={{ backgroundColor: '#58267215' }}>
                    <Search className="w-8 h-8" style={{ color: '#582672' }} />
                  </div>
                  <p className="text-lg" style={{ color: '#582672', fontWeight: 'bold' }}>
                    No se encontraron dependencias
                  </p>
                  <p className="text-sm text-gray-600 mt-2">
                    Intenta ajustar el término de búsqueda
                  </p>
                </div>
              )}
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}