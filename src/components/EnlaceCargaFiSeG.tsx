import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Input } from './ui/input';
import { motion } from 'motion/react';
import {
  ArrowLeft,
  Search,
  FileText,
  MessageSquare,
  ChevronRight,
  BarChart3,
  Filter,
  ArrowUpDown,
  ArrowDown,
} from 'lucide-react';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from './ui/table';
import { ProgramaPresupuestarioDetalle } from './ProgramaPresupuestarioDetalle';

interface ProgramaPresupuestario {
  clave: string;
  nombre: string;
  indicadoresRegistrados: number;
  comentariosPendientes: number;
}

interface EnlaceCargaFiSeGProps {
  onBack: () => void;
  dependencia: string;
  isAdmin?: boolean;
}

type SortField = 'indicadores' | 'comentarios' | null;
type SortDirection = 'asc' | 'desc';

export function EnlaceCargaFiSeG({ onBack, dependencia, isAdmin = false }: EnlaceCargaFiSeGProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [sortField, setSortField] = useState<SortField>(null);
  const [sortDirection, setSortDirection] = useState<SortDirection>('desc');
  const [selectedPrograma, setSelectedPrograma] = useState<ProgramaPresupuestario | null>(null);

  // Programas presupuestarios de la Secretaría de Educación Pública
  const programasPresupuestarios: ProgramaPresupuestario[] = [
    { clave: 'B008', nombre: 'Producción y distribución de libros y materiales educativos', indicadoresRegistrados: 4, comentariosPendientes: 0 },
    { clave: 'E022', nombre: 'Servicios de Educación Media Superior', indicadoresRegistrados: 6, comentariosPendientes: 2 },
    { clave: 'E023', nombre: 'Servicios de Educación Superior y Posgrado', indicadoresRegistrados: 5, comentariosPendientes: 1 },
    { clave: 'E024', nombre: 'Servicios de desarrollo Cultural', indicadoresRegistrados: 3, comentariosPendientes: 0 },
    { clave: 'E025', nombre: 'Servicios de producción y transmisión de materiales educativos, cultural', indicadoresRegistrados: 2, comentariosPendientes: 1 },
    { clave: 'E026', nombre: 'Servicios de producción y distribución de libros y materiales culturales', indicadoresRegistrados: 3, comentariosPendientes: 0 },
    { clave: 'E027', nombre: 'Servicios de atención al deporte', indicadoresRegistrados: 4, comentariosPendientes: 3 },
    { clave: 'E028', nombre: 'Servicios de normalización y certificación en competencias laborales', indicadoresRegistrados: 5, comentariosPendientes: 0 },
    { clave: 'E029', nombre: 'Servicios de educación para Adultos (INEA)', indicadoresRegistrados: 7, comentariosPendientes: 1 },
    { clave: 'E030', nombre: 'Servicios de educación Básica Comunitaria', indicadoresRegistrados: 6, comentariosPendientes: 2 },
    { clave: 'E084', nombre: 'Servicios de mantenimiento e infraestructura física educativa', indicadoresRegistrados: 4, comentariosPendientes: 0 },
    { clave: 'K008', nombre: 'Infraestructura para el derecho a la educación', indicadoresRegistrados: 3, comentariosPendientes: 0 },
    { clave: 'M001', nombre: 'Actividades de apoyo administrativo', indicadoresRegistrados: 5, comentariosPendientes: 1 },
    { clave: 'O001', nombre: 'Actividades de apoyo a la función pública y buen gobierno', indicadoresRegistrados: 4, comentariosPendientes: 0 },
    { clave: 'P026', nombre: 'Diseño de la Política Educativa y Regulación de los Servicios', indicadoresRegistrados: 6, comentariosPendientes: 2 },
    { clave: 'Q007', nombre: 'Investigación en ciencia, humanidades, tecnología e innovación', indicadoresRegistrados: 3, comentariosPendientes: 0 },
    { clave: 'S072', nombre: 'Beca Universal de Educación Básica Rita Cetina', indicadoresRegistrados: 5, comentariosPendientes: 1 },
    { clave: 'S243', nombre: 'Programa de Becas Elisa Acuña', indicadoresRegistrados: 4, comentariosPendientes: 0 },
    { clave: 'S247', nombre: 'Programa para el Desarrollo Profesional Docente', indicadoresRegistrados: 7, comentariosPendientes: 3 },
    { clave: 'S269', nombre: 'Programa de Cultura Física y Deporte', indicadoresRegistrados: 5, comentariosPendientes: 1 },
    { clave: 'S282', nombre: 'La Escuela es Nuestra', indicadoresRegistrados: 6, comentariosPendientes: 0 },
    { clave: 'S283', nombre: 'Jóvenes Escribiendo el Futuro', indicadoresRegistrados: 8, comentariosPendientes: 2 },
    { clave: 'S298', nombre: 'Atención de Planteles Públicos de Educación Media Superior con estudiant', indicadoresRegistrados: 4, comentariosPendientes: 1 },
    { clave: 'S311', nombre: 'Beca Universal de Educación Media Superior Benito Juárez', indicadoresRegistrados: 9, comentariosPendientes: 0 },
    { clave: 'U006', nombre: 'Subsidios para organismos descentralizados estatales', indicadoresRegistrados: 3, comentariosPendientes: 0 },
    { clave: 'U079', nombre: 'Expansión de la Educación Media Superior y Superior', indicadoresRegistrados: 5, comentariosPendientes: 2 },
    { clave: 'U080', nombre: 'Apoyos a centros y organizaciones de educación', indicadoresRegistrados: 4, comentariosPendientes: 0 },
    { clave: 'U081', nombre: 'Apoyos para la atención a problemas estructurales de las UPES', indicadoresRegistrados: 6, comentariosPendientes: 1 },
    { clave: 'U083', nombre: 'Universidades para el Bienestar Benito Juárez García', indicadoresRegistrados: 7, comentariosPendientes: 0 },
    { clave: 'U270', nombre: 'Programa Nacional de Inglés', indicadoresRegistrados: 4, comentariosPendientes: 1 },
    { clave: 'U295', nombre: 'Fortalecimiento de los Servicios de Educación Especial (PFSEE)', indicadoresRegistrados: 5, comentariosPendientes: 0 },
    { clave: 'U300', nombre: 'La Normal es Nuestra', indicadoresRegistrados: 3, comentariosPendientes: 0 },
    { clave: 'U312', nombre: 'Expansión de la Educación Inicial', indicadoresRegistrados: 6, comentariosPendientes: 2 },
    { clave: 'W001', nombre: 'Operaciones ajenas', indicadoresRegistrados: 2, comentariosPendientes: 0 },
  ];

  // Función para ordenar
  const handleSort = (field: SortField) => {
    if (sortField === field) {
      // Si ya está ordenado por este campo, cambiar dirección
      setSortDirection(sortDirection === 'desc' ? 'asc' : 'desc');
    } else {
      // Si es un nuevo campo, ordenar descendente por defecto
      setSortField(field);
      setSortDirection('desc');
    }
  };

  // Filtrar programas por búsqueda
  let filteredProgramas = programasPresupuestarios.filter(programa =>
    programa.clave.toLowerCase().includes(searchTerm.toLowerCase()) ||
    programa.nombre.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Aplicar ordenamiento
  if (sortField) {
    filteredProgramas = [...filteredProgramas].sort((a, b) => {
      let aValue = 0;
      let bValue = 0;

      if (sortField === 'indicadores') {
        aValue = a.indicadoresRegistrados;
        bValue = b.indicadoresRegistrados;
      } else if (sortField === 'comentarios') {
        aValue = a.comentariosPendientes;
        bValue = b.comentariosPendientes;
      }

      if (sortDirection === 'desc') {
        return bValue - aValue;
      } else {
        return aValue - bValue;
      }
    });
  }

  // Calcular totales
  const totalIndicadores = programasPresupuestarios.reduce((sum, p) => sum + p.indicadoresRegistrados, 0);
  const totalComentarios = programasPresupuestarios.reduce((sum, p) => sum + p.comentariosPendientes, 0);

  // Si hay un programa seleccionado, mostrar el detalle
  if (selectedPrograma) {
    return (
      <ProgramaPresupuestarioDetalle
        onBack={() => setSelectedPrograma(null)}
        programa={{
          clave: selectedPrograma.clave,
          nombre: selectedPrograma.nombre,
        }}
        isAdmin={isAdmin}
        dependencia={dependencia}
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
          Volver al inicio
        </Button>
        
        <div className="flex items-center justify-between mb-4">
          <div>
            <h1 className="text-3xl mb-2" style={{ color: '#582672', fontWeight: 'bold' }}>
              Registro de Indicadores
            </h1>
            <div className="h-1 w-24 rounded-full" style={{ backgroundColor: '#582672' }} />
          </div>
        </div>

        <p className="text-gray-600 mt-4">
          Define los indicadores administrativos con los que se evaluará el desempeño de tu dependencia
        </p>
      </motion.div>

      {/* Estadísticas rápidas */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="mb-6"
      >
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Card className="hover:shadow-md transition-shadow">
            <CardContent className="p-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-lg flex items-center justify-center" style={{ backgroundColor: '#58267215' }}>
                  <FileText className="w-6 h-6" style={{ color: '#582672' }} />
                </div>
                <div>
                  <p className="text-sm text-gray-600">Programas Presupuestarios</p>
                  <p className="text-3xl" style={{ fontWeight: 'bold' }}>{programasPresupuestarios.length}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="hover:shadow-md transition-shadow">
            <CardContent className="p-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-lg flex items-center justify-center" style={{ backgroundColor: '#6B728015' }}>
                  <BarChart3 className="w-6 h-6" style={{ color: '#6B7280' }} />
                </div>
                <div>
                  <p className="text-sm text-gray-600">Indicadores Registrados</p>
                  <p className="text-3xl" style={{ fontWeight: 'bold' }}>{totalIndicadores}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="hover:shadow-md transition-shadow">
            <CardContent className="p-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-lg flex items-center justify-center" style={{ backgroundColor: '#6B728015' }}>
                  <MessageSquare className="w-6 h-6" style={{ color: '#6B7280' }} />
                </div>
                <div>
                  <p className="text-sm text-gray-600">Comentarios Pendientes</p>
                  <p className="text-3xl" style={{ fontWeight: 'bold' }}>{totalComentarios}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </motion.div>

      {/* Búsqueda */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.1 }}
        className="mb-6"
      >
        <Card>
          <CardContent className="p-6">
            <div className="flex gap-4 items-center">
              <div className="flex-1">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <Input
                    placeholder="Buscar por clave o nombre del programa presupuestario..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10"
                  />
                </div>
              </div>

              {searchTerm && (
                <Button
                  variant="outline"
                  onClick={() => setSearchTerm('')}
                >
                  <Filter className="w-4 h-4 mr-2" />
                  Limpiar búsqueda
                </Button>
              )}
            </div>

            <div className="mt-3">
              <p className="text-sm text-gray-600">
                Mostrando <strong>{filteredProgramas.length}</strong> de <strong>{programasPresupuestarios.length}</strong> programas presupuestarios
              </p>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Tabla de programas presupuestarios */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.2 }}
      >
        <Card>
          <CardHeader>
            <CardTitle className="text-xl" style={{ color: '#582672', fontWeight: 'bold' }}>
              PROGRAMAS PRESUPUESTARIOS - {dependencia}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-[140px]">Clave del Programa</TableHead>
                  <TableHead className="w-[400px]">Nombre del Programa Presupuestario</TableHead>
                  <TableHead className="w-[180px] text-center">
                    <Button
                      variant="ghost"
                      onClick={() => handleSort('indicadores')}
                      className="w-full hover:bg-gray-100"
                    >
                      <span className="text-sm">Indicadores Registrados</span>
                      {sortField === 'indicadores' ? (
                        <ArrowDown className={`w-4 h-4 ml-2 transition-transform ${sortDirection === 'asc' ? 'rotate-180' : ''}`} />
                      ) : (
                        <ArrowUpDown className="w-4 h-4 ml-2 text-gray-400" />
                      )}
                    </Button>
                  </TableHead>
                  <TableHead className="w-[200px] text-center">
                    <Button
                      variant="ghost"
                      onClick={() => handleSort('comentarios')}
                      className="w-full hover:bg-gray-100"
                    >
                      <span className="text-sm">Comentarios Pendientes</span>
                      {sortField === 'comentarios' ? (
                        <ArrowDown className={`w-4 h-4 ml-2 transition-transform ${sortDirection === 'asc' ? 'rotate-180' : ''}`} />
                      ) : (
                        <ArrowUpDown className="w-4 h-4 ml-2 text-gray-400" />
                      )}
                    </Button>
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredProgramas.map((programa, index) => (
                  <motion.tr
                    key={programa.clave}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.3, delay: index * 0.02 }}
                    className="hover:bg-gray-50 transition-colors cursor-pointer"
                    onClick={() => setSelectedPrograma(programa)}
                  >
                    <TableCell>
                      <Badge 
                        variant="outline" 
                        className="text-sm font-mono"
                        style={{ borderColor: '#691B32', color: '#691B32', backgroundColor: '#691B3210' }}
                      >
                        {programa.clave}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <p className="text-sm" style={{ fontWeight: 'bold' }}>
                        {programa.nombre}
                      </p>
                    </TableCell>
                    <TableCell className="text-center">
                      <div className="flex items-center justify-center gap-2">
                        <div className="w-10 h-10 rounded-lg flex items-center justify-center" style={{ backgroundColor: '#6B728015' }}>
                          <BarChart3 className="w-5 h-5" style={{ color: '#6B7280' }} />
                        </div>
                        <span className="text-lg" style={{ fontWeight: 'bold' }}>
                          {programa.indicadoresRegistrados}
                        </span>
                      </div>
                    </TableCell>
                    <TableCell className="text-center">
                      <div className="flex items-center justify-center gap-2">
                        <div 
                          className="w-10 h-10 rounded-lg flex items-center justify-center" 
                          style={{ 
                            backgroundColor: '#6B728015'
                          }}
                        >
                          <MessageSquare 
                            className="w-5 h-5" 
                            style={{ 
                              color: '#6B7280'
                            }} 
                          />
                        </div>
                        <span 
                          className="text-lg" 
                          style={{ 
                            fontWeight: 'bold'
                          }}
                        >
                          {programa.comentariosPendientes}
                        </span>
                      </div>
                    </TableCell>
                  </motion.tr>
                ))}
              </TableBody>
            </Table>

            {filteredProgramas.length === 0 && (
              <div className="text-center py-12">
                <div className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4" style={{ backgroundColor: '#58267215' }}>
                  <Search className="w-8 h-8" style={{ color: '#582672' }} />
                </div>
                <p className="text-lg" style={{ color: '#582672', fontWeight: 'bold' }}>
                  No se encontraron programas presupuestarios
                </p>
                <p className="text-sm text-gray-600 mt-2">
                  Intenta con otros términos de búsqueda
                </p>
              </div>
            )}
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}