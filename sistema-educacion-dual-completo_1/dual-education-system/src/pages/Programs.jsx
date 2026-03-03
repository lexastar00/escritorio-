import React from 'react';
import { BookOpen, Calendar, Users, Clock } from 'lucide-react';

function Programs() {
  const programs = [
    {
      id: 1,
      name: 'Ingeniería Industrial - Dual',
      institution: 'Instituto Tecnológico de México',
      duration: '4 años',
      students: 245,
      companies: 32,
      startDate: '2024-08-15',
      status: 'active'
    },
    {
      id: 2,
      name: 'Administración de Empresas - Dual',
      institution: 'Universidad Estatal del Valle',
      duration: '4 años',
      students: 180,
      companies: 28,
      startDate: '2024-08-20',
      status: 'active'
    }
  ];

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Programas</h1>
          <p className="mt-1 text-sm text-gray-600">
            Gestión de programas de educación dual
          </p>
        </div>
        <button className="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700">
          Nuevo Programa
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {programs.map(program => (
          <div key={program.id} className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="flex items-start justify-between mb-4">
              <div>
                <h3 className="text-lg font-semibold text-gray-900">{program.name}</h3>
                <p className="text-sm text-gray-600">{program.institution}</p>
              </div>
              <span className="px-3 py-1 text-xs font-medium rounded-full bg-green-100 text-green-800">
                Activo
              </span>
            </div>
            
            <div className="grid grid-cols-2 gap-4 mb-4">
              <div className="flex items-center gap-2">
                <Clock className="h-4 w-4 text-gray-400" />
                <span className="text-sm text-gray-600">Duración: {program.duration}</span>
              </div>
              <div className="flex items-center gap-2">
                <Calendar className="h-4 w-4 text-gray-400" />
                <span className="text-sm text-gray-600">Inicio: {new Date(program.startDate).toLocaleDateString()}</span>
              </div>
              <div className="flex items-center gap-2">
                <Users className="h-4 w-4 text-gray-400" />
                <span className="text-sm text-gray-600">{program.students} estudiantes</span>
              </div>
              <div className="flex items-center gap-2">
                <BookOpen className="h-4 w-4 text-gray-400" />
                <span className="text-sm text-gray-600">{program.companies} empresas</span>
              </div>
            </div>
            
            <div className="flex gap-2">
              <button className="flex-1 px-3 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 text-sm">
                Ver Detalles
              </button>
              <button className="flex-1 px-3 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 text-sm">
                Gestionar
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Programs;
