import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Plus,
  Search,
  Filter,
  Download,
  Upload,
  Edit,
  Trash2,
  Eye,
  Mail,
  Phone,
  MapPin,
  Calendar,
  Award,
  BookOpen,
  X,
  Check,
  AlertCircle,
  User,
  Building,
  Hash
} from 'lucide-react';
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';

function Students() {
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [modalMode, setModalMode] = useState('create'); // create, edit, view
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  const { register, handleSubmit, reset, setValue, formState: { errors } } = useForm();

  // Mock data de estudiantes
  const [students] = useState([
    {
      id: 1,
      matricula: '2021001',
      name: 'Ana María García López',
      email: 'ana.garcia@email.com',
      phone: '5512345678',
      program: 'Ingeniería Industrial',
      company: 'TechCorp México',
      academicMentor: 'Dr. Juan Pérez',
      companyMentor: 'Ing. Laura Martínez',
      status: 'active',
      progress: 75,
      startDate: '2024-01-15',
      expectedEndDate: '2024-12-15',
      address: 'Col. Centro, CDMX',
      semester: '7mo'
    },
    {
      id: 2,
      matricula: '2021002',
      name: 'Carlos Eduardo Ramírez Silva',
      email: 'carlos.ramirez@email.com',
      phone: '5523456789',
      program: 'Administración de Empresas',
      company: 'Grupo Financiero Alpha',
      academicMentor: 'Mtra. Sofia Hernández',
      companyMentor: 'Lic. Roberto Díaz',
      status: 'active',
      progress: 60,
      startDate: '2024-02-01',
      expectedEndDate: '2024-12-20',
      address: 'Col. Polanco, CDMX',
      semester: '6to'
    },
    {
      id: 3,
      matricula: '2021003',
      name: 'María Fernanda Torres Mendoza',
      email: 'maria.torres@email.com',
      phone: '5534567890',
      program: 'Tecnologías de la Información',
      company: 'InnovaTech Solutions',
      academicMentor: 'Dr. Miguel Ángel Castro',
      companyMentor: 'Ing. Patricia Gómez',
      status: 'completed',
      progress: 100,
      startDate: '2023-08-01',
      expectedEndDate: '2024-06-30',
      address: 'Col. Roma Norte, CDMX',
      semester: '8vo'
    },
    {
      id: 4,
      matricula: '2021004',
      name: 'Luis Alberto Mendoza Flores',
      email: 'luis.mendoza@email.com',
      phone: '5545678901',
      program: 'Ingeniería en Sistemas',
      company: 'DataSoft Internacional',
      academicMentor: 'Ing. Carmen Rodríguez',
      companyMentor: 'Ing. Andrés López',
      status: 'inactive',
      progress: 30,
      startDate: '2024-01-10',
      expectedEndDate: '2024-12-10',
      address: 'Col. Coyoacán, CDMX',
      semester: '5to'
    },
    {
      id: 5,
      matricula: '2021005',
      name: 'Daniela Sofía Herrera Gutiérrez',
      email: 'daniela.herrera@email.com',
      phone: '5556789012',
      program: 'Mercadotecnia Digital',
      company: 'Marketing Pro Agency',
      academicMentor: 'Lic. Fernando Vázquez',
      companyMentor: 'Lic. Ana Beltrán',
      status: 'active',
      progress: 85,
      startDate: '2024-01-20',
      expectedEndDate: '2024-11-30',
      address: 'Col. Del Valle, CDMX',
      semester: '7mo'
    }
  ]);

  // Filtrar estudiantes
  const filteredStudents = useMemo(() => {
    let filtered = [...students];

    // Filtro por búsqueda
    if (searchTerm) {
      filtered = filtered.filter(student =>
        student.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        student.matricula.includes(searchTerm) ||
        student.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
        student.program.toLowerCase().includes(searchTerm.toLowerCase()) ||
        student.company.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Filtro por estado
    if (filterStatus !== 'all') {
      filtered = filtered.filter(student => student.status === filterStatus);
    }

    return filtered;
  }, [students, searchTerm, filterStatus]);

  // Paginación
  const totalPages = Math.ceil(filteredStudents.length / itemsPerPage);
  const paginatedStudents = filteredStudents.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const openModal = (mode, student = null) => {
    setModalMode(mode);
    setSelectedStudent(student);
    
    if (mode === 'edit' && student) {
      // Prellenar el formulario con los datos del estudiante
      Object.keys(student).forEach(key => {
        setValue(key, student[key]);
      });
    } else {
      reset();
    }
    
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setSelectedStudent(null);
    reset();
  };

  const onSubmit = (data) => {
    if (modalMode === 'create') {
      toast.success('Estudiante registrado exitosamente');
    } else if (modalMode === 'edit') {
      toast.success('Estudiante actualizado exitosamente');
    }
    closeModal();
  };

  const deleteStudent = (student) => {
    if (window.confirm(`¿Estás seguro de eliminar a ${student.name}?`)) {
      toast.success('Estudiante eliminado exitosamente');
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'active':
        return 'bg-green-100 text-green-800';
      case 'completed':
        return 'bg-blue-100 text-blue-800';
      case 'inactive':
        return 'bg-gray-100 text-gray-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusText = (status) => {
    switch (status) {
      case 'active':
        return 'Activo';
      case 'completed':
        return 'Completado';
      case 'inactive':
        return 'Inactivo';
      default:
        return status;
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Estudiantes</h1>
          <p className="mt-1 text-sm text-gray-600">
            Gestión de estudiantes en el programa de educación dual
          </p>
        </div>
        <div className="mt-4 sm:mt-0 flex gap-3">
          <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors flex items-center gap-2">
            <Upload className="h-4 w-4" />
            Importar
          </button>
          <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors flex items-center gap-2">
            <Download className="h-4 w-4" />
            Exportar
          </button>
          <button
            onClick={() => openModal('create')}
            className="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors flex items-center gap-2"
          >
            <Plus className="h-4 w-4" />
            Nuevo Estudiante
          </button>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4">
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
            <input
              type="text"
              placeholder="Buscar por nombre, matrícula, programa o empresa..."
              className="pl-10 pr-4 py-2 w-full border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <select
            className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
          >
            <option value="all">Todos los estados</option>
            <option value="active">Activos</option>
            <option value="completed">Completados</option>
            <option value="inactive">Inactivos</option>
          </select>
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Estudiante
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Programa
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Empresa
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Progreso
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Estado
                </th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Acciones
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {paginatedStudents.map((student) => (
                <tr key={student.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4">
                    <div>
                      <div className="text-sm font-medium text-gray-900">
                        {student.name}
                      </div>
                      <div className="text-sm text-gray-500">
                        {student.matricula} • {student.email}
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="text-sm text-gray-900">{student.program}</div>
                    <div className="text-sm text-gray-500">{student.semester} Semestre</div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="text-sm text-gray-900">{student.company}</div>
                    <div className="text-sm text-gray-500">Mentor: {student.companyMentor}</div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div
                        className="bg-primary-600 h-2 rounded-full transition-all"
                        style={{ width: `${student.progress}%` }}
                      ></div>
                    </div>
                    <span className="text-xs text-gray-500 mt-1">{student.progress}%</span>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(student.status)}`}>
                      {getStatusText(student.status)}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <button
                        onClick={() => openModal('view', student)}
                        className="p-1 hover:bg-gray-100 rounded transition-colors"
                        title="Ver detalles"
                      >
                        <Eye className="h-4 w-4 text-gray-500" />
                      </button>
                      <button
                        onClick={() => openModal('edit', student)}
                        className="p-1 hover:bg-gray-100 rounded transition-colors"
                        title="Editar"
                      >
                        <Edit className="h-4 w-4 text-gray-500" />
                      </button>
                      <button
                        onClick={() => deleteStudent(student)}
                        className="p-1 hover:bg-gray-100 rounded transition-colors"
                        title="Eliminar"
                      >
                        <Trash2 className="h-4 w-4 text-red-500" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="px-6 py-4 border-t border-gray-200 flex items-center justify-between">
            <div className="text-sm text-gray-700">
              Mostrando {((currentPage - 1) * itemsPerPage) + 1} a {Math.min(currentPage * itemsPerPage, filteredStudents.length)} de {filteredStudents.length} estudiantes
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                disabled={currentPage === 1}
                className="px-3 py-1 border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Anterior
              </button>
              {[...Array(totalPages)].map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrentPage(i + 1)}
                  className={`px-3 py-1 rounded-lg ${
                    currentPage === i + 1
                      ? 'bg-primary-600 text-white'
                      : 'border border-gray-300 hover:bg-gray-50'
                  }`}
                >
                  {i + 1}
                </button>
              ))}
              <button
                onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                disabled={currentPage === totalPages}
                className="px-3 py-1 border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Siguiente
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Modal */}
      <AnimatePresence>
        {showModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50"
            onClick={closeModal}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-white rounded-xl shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="p-6 border-b border-gray-200">
                <div className="flex items-center justify-between">
                  <h2 className="text-xl font-semibold text-gray-900">
                    {modalMode === 'create' && 'Nuevo Estudiante'}
                    {modalMode === 'edit' && 'Editar Estudiante'}
                    {modalMode === 'view' && 'Detalles del Estudiante'}
                  </h2>
                  <button
                    onClick={closeModal}
                    className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                  >
                    <X className="h-5 w-5 text-gray-500" />
                  </button>
                </div>
              </div>

              {modalMode === 'view' && selectedStudent ? (
                <div className="p-6 space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <h3 className="text-sm font-medium text-gray-500 mb-2">Información Personal</h3>
                      <div className="space-y-3">
                        <div className="flex items-center gap-3">
                          <Hash className="h-4 w-4 text-gray-400" />
                          <div>
                            <p className="text-sm text-gray-500">Matrícula</p>
                            <p className="font-medium">{selectedStudent.matricula}</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-3">
                          <User className="h-4 w-4 text-gray-400" />
                          <div>
                            <p className="text-sm text-gray-500">Nombre</p>
                            <p className="font-medium">{selectedStudent.name}</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-3">
                          <Mail className="h-4 w-4 text-gray-400" />
                          <div>
                            <p className="text-sm text-gray-500">Email</p>
                            <p className="font-medium">{selectedStudent.email}</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-3">
                          <Phone className="h-4 w-4 text-gray-400" />
                          <div>
                            <p className="text-sm text-gray-500">Teléfono</p>
                            <p className="font-medium">{selectedStudent.phone}</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-3">
                          <MapPin className="h-4 w-4 text-gray-400" />
                          <div>
                            <p className="text-sm text-gray-500">Dirección</p>
                            <p className="font-medium">{selectedStudent.address}</p>
                          </div>
                        </div>
                      </div>
                    </div>
                    
                    <div>
                      <h3 className="text-sm font-medium text-gray-500 mb-2">Información Académica</h3>
                      <div className="space-y-3">
                        <div className="flex items-center gap-3">
                          <BookOpen className="h-4 w-4 text-gray-400" />
                          <div>
                            <p className="text-sm text-gray-500">Programa</p>
                            <p className="font-medium">{selectedStudent.program}</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-3">
                          <Award className="h-4 w-4 text-gray-400" />
                          <div>
                            <p className="text-sm text-gray-500">Semestre</p>
                            <p className="font-medium">{selectedStudent.semester}</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-3">
                          <Building className="h-4 w-4 text-gray-400" />
                          <div>
                            <p className="text-sm text-gray-500">Empresa</p>
                            <p className="font-medium">{selectedStudent.company}</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-3">
                          <User className="h-4 w-4 text-gray-400" />
                          <div>
                            <p className="text-sm text-gray-500">Mentor Académico</p>
                            <p className="font-medium">{selectedStudent.academicMentor}</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-3">
                          <User className="h-4 w-4 text-gray-400" />
                          <div>
                            <p className="text-sm text-gray-500">Mentor Empresarial</p>
                            <p className="font-medium">{selectedStudent.companyMentor}</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  <div>
                    <h3 className="text-sm font-medium text-gray-500 mb-2">Progreso del Programa</h3>
                    <div className="space-y-3">
                      <div>
                        <div className="flex justify-between text-sm mb-1">
                          <span>Progreso General</span>
                          <span className="font-medium">{selectedStudent.progress}%</span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-3">
                          <div
                            className="bg-primary-600 h-3 rounded-full transition-all"
                            style={{ width: `${selectedStudent.progress}%` }}
                          ></div>
                        </div>
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div className="flex items-center gap-3">
                          <Calendar className="h-4 w-4 text-gray-400" />
                          <div>
                            <p className="text-sm text-gray-500">Fecha de Inicio</p>
                            <p className="font-medium">{new Date(selectedStudent.startDate).toLocaleDateString()}</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-3">
                          <Calendar className="h-4 w-4 text-gray-400" />
                          <div>
                            <p className="text-sm text-gray-500">Fecha Esperada de Fin</p>
                            <p className="font-medium">{new Date(selectedStudent.expectedEndDate).toLocaleDateString()}</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit(onSubmit)} className="p-6 space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Matrícula
                      </label>
                      <input
                        {...register('matricula', { required: 'La matrícula es requerida' })}
                        type="text"
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                      />
                      {errors.matricula && (
                        <p className="text-sm text-red-600 mt-1">{errors.matricula.message}</p>
                      )}
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Nombre Completo
                      </label>
                      <input
                        {...register('name', { required: 'El nombre es requerido' })}
                        type="text"
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                      />
                      {errors.name && (
                        <p className="text-sm text-red-600 mt-1">{errors.name.message}</p>
                      )}
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Email
                      </label>
                      <input
                        {...register('email', { 
                          required: 'El email es requerido',
                          pattern: {
                            value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                            message: 'Email inválido'
                          }
                        })}
                        type="email"
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                      />
                      {errors.email && (
                        <p className="text-sm text-red-600 mt-1">{errors.email.message}</p>
                      )}
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Teléfono
                      </label>
                      <input
                        {...register('phone', { required: 'El teléfono es requerido' })}
                        type="tel"
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                      />
                      {errors.phone && (
                        <p className="text-sm text-red-600 mt-1">{errors.phone.message}</p>
                      )}
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Programa
                      </label>
                      <select
                        {...register('program', { required: 'Selecciona un programa' })}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                      >
                        <option value="">Seleccionar...</option>
                        <option value="Ingeniería Industrial">Ingeniería Industrial</option>
                        <option value="Ingeniería en Sistemas">Ingeniería en Sistemas</option>
                        <option value="Administración de Empresas">Administración de Empresas</option>
                        <option value="Tecnologías de la Información">Tecnologías de la Información</option>
                        <option value="Mercadotecnia Digital">Mercadotecnia Digital</option>
                      </select>
                      {errors.program && (
                        <p className="text-sm text-red-600 mt-1">{errors.program.message}</p>
                      )}
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Semestre
                      </label>
                      <select
                        {...register('semester', { required: 'Selecciona el semestre' })}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                      >
                        <option value="">Seleccionar...</option>
                        <option value="5to">5to Semestre</option>
                        <option value="6to">6to Semestre</option>
                        <option value="7mo">7mo Semestre</option>
                        <option value="8vo">8vo Semestre</option>
                        <option value="9no">9no Semestre</option>
                      </select>
                      {errors.semester && (
                        <p className="text-sm text-red-600 mt-1">{errors.semester.message}</p>
                      )}
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Empresa
                      </label>
                      <input
                        {...register('company', { required: 'La empresa es requerida' })}
                        type="text"
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                      />
                      {errors.company && (
                        <p className="text-sm text-red-600 mt-1">{errors.company.message}</p>
                      )}
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Estado
                      </label>
                      <select
                        {...register('status', { required: 'Selecciona el estado' })}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                      >
                        <option value="">Seleccionar...</option>
                        <option value="active">Activo</option>
                        <option value="completed">Completado</option>
                        <option value="inactive">Inactivo</option>
                      </select>
                      {errors.status && (
                        <p className="text-sm text-red-600 mt-1">{errors.status.message}</p>
                      )}
                    </div>
                  </div>
                  
                  <div className="flex justify-end gap-3 pt-4 border-t border-gray-200">
                    <button
                      type="button"
                      onClick={closeModal}
                      className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
                    >
                      Cancelar
                    </button>
                    <button
                      type="submit"
                      className="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors"
                    >
                      {modalMode === 'create' ? 'Crear Estudiante' : 'Guardar Cambios'}
                    </button>
                  </div>
                </form>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default Students;
