import React from 'react';
import { FileText, Calendar, User, CheckCircle, Clock, AlertCircle } from 'lucide-react';

function Evaluations() {
  const evaluations = [
    {
      id: 1,
      student: 'Ana María García',
      program: 'Ingeniería Industrial',
      type: 'Parcial',
      date: '2024-10-15',
      academicScore: 9.2,
      companyScore: 9.5,
      status: 'completed'
    },
    {
      id: 2,
      student: 'Carlos Ramírez',
      program: 'Administración',
      type: 'Final',
      date: '2024-10-20',
      academicScore: 8.8,
      companyScore: 9.0,
      status: 'completed'
    },
    {
      id: 3,
      student: 'María Torres',
      program: 'TI',
      type: 'Parcial',
      date: '2024-11-01',
      academicScore: null,
      companyScore: null,
      status: 'pending'
    }
  ];

  const getStatusIcon = (status) => {
    switch(status) {
      case 'completed':
        return <CheckCircle className="h-5 w-5 text-green-600" />;
      case 'pending':
        return <Clock className="h-5 w-5 text-yellow-600" />;
      case 'overdue':
        return <AlertCircle className="h-5 w-5 text-red-600" />;
      default:
        return null;
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Evaluaciones</h1>
          <p className="mt-1 text-sm text-gray-600">
            Seguimiento y evaluación de estudiantes
          </p>
        </div>
        <button className="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700">
          Nueva Evaluación
        </button>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200">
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
                  Tipo
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Fecha
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Calif. Académica
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Calif. Empresa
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
              {evaluations.map(evaluation => (
                <tr key={evaluation.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <User className="h-5 w-5 text-gray-400 mr-2" />
                      <span className="text-sm font-medium text-gray-900">{evaluation.student}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                    {evaluation.program}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                      evaluation.type === 'Parcial' 
                        ? 'bg-blue-100 text-blue-800'
                        : 'bg-purple-100 text-purple-800'
                    }`}>
                      {evaluation.type}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                    {new Date(evaluation.date).toLocaleDateString()}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    {evaluation.academicScore ? (
                      <span className="text-sm font-semibold text-gray-900">{evaluation.academicScore}</span>
                    ) : (
                      <span className="text-sm text-gray-400">Pendiente</span>
                    )}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    {evaluation.companyScore ? (
                      <span className="text-sm font-semibold text-gray-900">{evaluation.companyScore}</span>
                    ) : (
                      <span className="text-sm text-gray-400">Pendiente</span>
                    )}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      {getStatusIcon(evaluation.status)}
                      <span className="ml-2 text-sm text-gray-600">
                        {evaluation.status === 'completed' ? 'Completada' : 'Pendiente'}
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                    <button className="text-primary-600 hover:text-primary-900">
                      {evaluation.status === 'pending' ? 'Evaluar' : 'Ver'}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default Evaluations;
