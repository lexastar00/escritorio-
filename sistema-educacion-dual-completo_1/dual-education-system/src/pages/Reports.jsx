import React from 'react';
import { BarChart3, Download, FileText, TrendingUp, Calendar, Filter } from 'lucide-react';
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

function Reports() {
  const performanceData = [
    { month: 'Ene', academico: 8.5, empresarial: 8.8 },
    { month: 'Feb', academico: 8.7, empresarial: 9.0 },
    { month: 'Mar', academico: 8.9, empresarial: 9.1 },
    { month: 'Abr', academico: 9.0, empresarial: 9.2 },
    { month: 'May', academico: 9.1, empresarial: 9.3 },
    { month: 'Jun', academico: 9.2, empresarial: 9.4 }
  ];

  const reports = [
    {
      id: 1,
      name: 'Reporte Mensual - Noviembre 2024',
      type: 'Mensual',
      date: '2024-11-01',
      status: 'Generado'
    },
    {
      id: 2,
      name: 'Evaluación Trimestral Q3 2024',
      type: 'Trimestral',
      date: '2024-10-01',
      status: 'Generado'
    },
    {
      id: 3,
      name: 'Reporte de Desempeño Anual 2024',
      type: 'Anual',
      date: '2024-12-31',
      status: 'Pendiente'
    }
  ];

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Reportes</h1>
          <p className="mt-1 text-sm text-gray-600">
            Generación y análisis de reportes del sistema
          </p>
        </div>
        <div className="flex gap-3">
          <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 flex items-center gap-2">
            <Filter className="h-4 w-4" />
            Filtrar
          </button>
          <button className="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 flex items-center gap-2">
            <FileText className="h-4 w-4" />
            Generar Reporte
          </button>
        </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Rendimiento Promedio</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={performanceData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis domain={[8, 10]} />
              <Tooltip />
              <Legend />
              <Line type="monotone" dataKey="academico" stroke="#3B82F6" name="Académico" />
              <Line type="monotone" dataKey="empresarial" stroke="#10B981" name="Empresarial" />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Estudiantes por Programa</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={[
              { programa: 'Ing. Industrial', estudiantes: 450 },
              { programa: 'Administración', estudiantes: 320 },
              { programa: 'TI', estudiantes: 280 },
              { programa: 'Mercadotecnia', estudiantes: 195 }
            ]}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="programa" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="estudiantes" fill="#8B5CF6" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Reports Table */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200">
        <div className="p-4 border-b border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900">Reportes Recientes</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Nombre
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Tipo
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Fecha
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
              {reports.map(report => (
                <tr key={report.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <FileText className="h-5 w-5 text-gray-400 mr-2" />
                      <span className="text-sm font-medium text-gray-900">{report.name}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="px-2 py-1 text-xs font-medium rounded-full bg-blue-100 text-blue-800">
                      {report.type}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                    {new Date(report.date).toLocaleDateString()}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                      report.status === 'Generado' 
                        ? 'bg-green-100 text-green-800'
                        : 'bg-yellow-100 text-yellow-800'
                    }`}>
                      {report.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-right">
                    {report.status === 'Generado' ? (
                      <button className="text-primary-600 hover:text-primary-900 flex items-center gap-1 ml-auto">
                        <Download className="h-4 w-4" />
                        Descargar
                      </button>
                    ) : (
                      <button className="text-gray-600 hover:text-gray-900">
                        Generar
                      </button>
                    )}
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

export default Reports;
