import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Plus,
  Search,
  Building2,
  MapPin,
  Phone,
  Mail,
  Globe,
  Users,
  FileText,
  Edit,
  Trash2,
  Eye,
  Filter,
  Download,
  Upload,
  Briefcase,
  TrendingUp
} from 'lucide-react';
import toast from 'react-hot-toast';

function Companies() {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterSector, setFilterSector] = useState('all');

  const companies = [
    {
      id: 1,
      name: 'TechCorp México',
      rfc: 'TCM980101ABC',
      sector: 'Tecnología',
      address: 'Av. Reforma 123, CDMX',
      phone: '5551234567',
      email: 'contacto@techcorp.mx',
      website: 'www.techcorp.mx',
      contactPerson: 'Ing. Laura Martínez',
      activeStudents: 25,
      totalPositions: 30,
      status: 'active',
      rating: 4.8
    },
    {
      id: 2,
      name: 'Grupo Financiero Alpha',
      rfc: 'GFA990202DEF',
      sector: 'Finanzas',
      address: 'Torre Ejecutiva, Polanco',
      phone: '5552345678',
      email: 'rh@grupoalpha.mx',
      website: 'www.grupoalpha.mx',
      contactPerson: 'Lic. Roberto Díaz',
      activeStudents: 15,
      totalPositions: 20,
      status: 'active',
      rating: 4.6
    },
    {
      id: 3,
      name: 'InnovaTech Solutions',
      rfc: 'ITS000303GHI',
      sector: 'Consultoría',
      address: 'Roma Norte 456, CDMX',
      phone: '5553456789',
      email: 'talento@innovatech.com',
      website: 'www.innovatech.com',
      contactPerson: 'Ing. Patricia Gómez',
      activeStudents: 20,
      totalPositions: 25,
      status: 'active',
      rating: 4.9
    },
    {
      id: 4,
      name: 'DataSoft Internacional',
      rfc: 'DSI010404JKL',
      sector: 'Software',
      address: 'Santa Fe 789, CDMX',
      phone: '5554567890',
      email: 'careers@datasoft.mx',
      website: 'www.datasoft.mx',
      contactPerson: 'Ing. Andrés López',
      activeStudents: 18,
      totalPositions: 22,
      status: 'active',
      rating: 4.7
    },
    {
      id: 5,
      name: 'Marketing Pro Agency',
      rfc: 'MPA020505MNO',
      sector: 'Marketing',
      address: 'Del Valle Sur, CDMX',
      phone: '5555678901',
      email: 'talent@marketingpro.mx',
      website: 'www.marketingpro.mx',
      contactPerson: 'Lic. Ana Beltrán',
      activeStudents: 12,
      totalPositions: 15,
      status: 'active',
      rating: 4.5
    }
  ];

  const filteredCompanies = companies.filter(company => {
    const matchesSearch = company.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         company.rfc.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         company.sector.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesSector = filterSector === 'all' || company.sector === filterSector;
    return matchesSearch && matchesSector;
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Empresas</h1>
          <p className="mt-1 text-sm text-gray-600">
            Gestión de unidades económicas participantes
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
          <button className="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors flex items-center gap-2">
            <Plus className="h-4 w-4" />
            Nueva Empresa
          </button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Total Empresas</p>
              <p className="text-2xl font-bold text-gray-900">186</p>
            </div>
            <Building2 className="h-8 w-8 text-blue-600" />
          </div>
        </div>
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Empresas Activas</p>
              <p className="text-2xl font-bold text-gray-900">172</p>
            </div>
            <TrendingUp className="h-8 w-8 text-green-600" />
          </div>
        </div>
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Posiciones Totales</p>
              <p className="text-2xl font-bold text-gray-900">450</p>
            </div>
            <Briefcase className="h-8 w-8 text-purple-600" />
          </div>
        </div>
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Estudiantes Activos</p>
              <p className="text-2xl font-bold text-gray-900">380</p>
            </div>
            <Users className="h-8 w-8 text-yellow-600" />
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4">
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
            <input
              type="text"
              placeholder="Buscar por nombre, RFC o sector..."
              className="pl-10 pr-4 py-2 w-full border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <select
            className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
            value={filterSector}
            onChange={(e) => setFilterSector(e.target.value)}
          >
            <option value="all">Todos los sectores</option>
            <option value="Tecnología">Tecnología</option>
            <option value="Finanzas">Finanzas</option>
            <option value="Consultoría">Consultoría</option>
            <option value="Software">Software</option>
            <option value="Marketing">Marketing</option>
          </select>
        </div>
      </div>

      {/* Companies Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredCompanies.map((company) => (
          <motion.div
            key={company.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-lg transition-shadow"
          >
            <div className="flex items-start justify-between mb-4">
              <div>
                <h3 className="text-lg font-semibold text-gray-900">{company.name}</h3>
                <p className="text-sm text-gray-500">RFC: {company.rfc}</p>
              </div>
              <span className="px-2 py-1 text-xs font-medium rounded-full bg-blue-100 text-blue-800">
                {company.sector}
              </span>
            </div>

            <div className="space-y-2 mb-4">
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <MapPin className="h-4 w-4" />
                {company.address}
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <Phone className="h-4 w-4" />
                {company.phone}
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <Mail className="h-4 w-4" />
                {company.email}
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <Globe className="h-4 w-4" />
                {company.website}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 py-4 border-t border-b border-gray-200">
              <div className="text-center">
                <p className="text-2xl font-bold text-gray-900">{company.activeStudents}</p>
                <p className="text-xs text-gray-500">Estudiantes Activos</p>
              </div>
              <div className="text-center">
                <p className="text-2xl font-bold text-gray-900">{company.totalPositions}</p>
                <p className="text-xs text-gray-500">Posiciones Totales</p>
              </div>
            </div>

            <div className="mt-4 flex items-center justify-between">
              <div className="flex items-center gap-1">
                {[...Array(5)].map((_, i) => (
                  <svg
                    key={i}
                    className={`h-4 w-4 ${
                      i < Math.floor(company.rating) ? 'text-yellow-400' : 'text-gray-300'
                    }`}
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
                <span className="text-sm text-gray-600 ml-1">{company.rating}</span>
              </div>
              <div className="flex items-center gap-2">
                <button className="p-1 hover:bg-gray-100 rounded transition-colors">
                  <Eye className="h-4 w-4 text-gray-500" />
                </button>
                <button className="p-1 hover:bg-gray-100 rounded transition-colors">
                  <Edit className="h-4 w-4 text-gray-500" />
                </button>
                <button className="p-1 hover:bg-gray-100 rounded transition-colors">
                  <Trash2 className="h-4 w-4 text-red-500" />
                </button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

export default Companies;
