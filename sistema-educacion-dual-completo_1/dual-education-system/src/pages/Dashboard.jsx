import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  Users,
  Building2,
  GraduationCap,
  TrendingUp,
  Award,
  Calendar,
  FileText,
  Activity,
  BarChart3,
  Briefcase,
  UserCheck,
  Target
} from 'lucide-react';
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  Area,
  AreaChart
} from 'recharts';
import { useAuth } from '../context/AuthContext';

function Dashboard() {
  const { user } = useAuth();
  const [selectedPeriod, setSelectedPeriod] = useState('month');

  // Mock data para las estadísticas
  const stats = [
    {
      title: 'Estudiantes Activos',
      value: '1,245',
      change: '+12.5%',
      trend: 'up',
      icon: Users,
      color: 'text-blue-600',
      bgColor: 'bg-blue-100'
    },
    {
      title: 'Empresas Asociadas',
      value: '186',
      change: '+8.3%',
      trend: 'up',
      icon: Building2,
      color: 'text-green-600',
      bgColor: 'bg-green-100'
    },
    {
      title: 'Programas Activos',
      value: '24',
      change: '+2',
      trend: 'up',
      icon: GraduationCap,
      color: 'text-purple-600',
      bgColor: 'bg-purple-100'
    },
    {
      title: 'Tasa de Éxito',
      value: '94.8%',
      change: '+3.2%',
      trend: 'up',
      icon: TrendingUp,
      color: 'text-yellow-600',
      bgColor: 'bg-yellow-100'
    }
  ];

  const monthlyData = [
    { name: 'Ene', estudiantes: 950, empresas: 150, completados: 85 },
    { name: 'Feb', estudiantes: 980, empresas: 158, completados: 92 },
    { name: 'Mar', estudiantes: 1020, empresas: 165, completados: 88 },
    { name: 'Abr', estudiantes: 1080, empresas: 170, completados: 95 },
    { name: 'May', estudiantes: 1150, empresas: 178, completados: 102 },
    { name: 'Jun', estudiantes: 1245, empresas: 186, completados: 110 }
  ];

  const programDistribution = [
    { name: 'Ingeniería', value: 450, color: '#3B82F6' },
    { name: 'Administración', value: 320, color: '#10B981' },
    { name: 'Tecnología', value: 280, color: '#8B5CF6' },
    { name: 'Salud', value: 195, color: '#F59E0B' }
  ];

  const recentActivities = [
    {
      id: 1,
      type: 'student',
      message: 'María González se inscribió en el programa de Ingeniería Industrial',
      time: 'Hace 2 horas',
      icon: Users,
      color: 'text-blue-600'
    },
    {
      id: 2,
      type: 'company',
      message: 'TechCorp MX agregó 5 nuevas vacantes',
      time: 'Hace 4 horas',
      icon: Building2,
      color: 'text-green-600'
    },
    {
      id: 3,
      type: 'evaluation',
      message: 'Se completó la evaluación trimestral del programa de TI',
      time: 'Hace 6 horas',
      icon: FileText,
      color: 'text-purple-600'
    },
    {
      id: 4,
      type: 'mentor',
      message: 'Dr. Juan Pérez fue asignado como mentor académico',
      time: 'Hace 8 horas',
      icon: UserCheck,
      color: 'text-yellow-600'
    }
  ];

  const upcomingEvents = [
    {
      id: 1,
      title: 'Feria de Empresas Dual 2024',
      date: '15 Dic 2024',
      time: '10:00 AM',
      location: 'Auditorio Principal',
      type: 'event'
    },
    {
      id: 2,
      title: 'Evaluación Semestral - Ingeniería',
      date: '18 Dic 2024',
      time: '2:00 PM',
      location: 'Sala de Juntas A',
      type: 'evaluation'
    },
    {
      id: 3,
      title: 'Capacitación para Mentores',
      date: '22 Dic 2024',
      time: '9:00 AM',
      location: 'Virtual',
      type: 'training'
    }
  ];

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">
            Bienvenido, {user?.name}
          </h1>
          <p className="mt-1 text-sm text-gray-600">
            Panel de control del Sistema de Educación Dual
          </p>
        </div>
        
        <div className="mt-4 sm:mt-0 flex items-center gap-2">
          <select
            value={selectedPeriod}
            onChange={(e) => setSelectedPeriod(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
          >
            <option value="week">Esta Semana</option>
            <option value="month">Este Mes</option>
            <option value="quarter">Este Trimestre</option>
            <option value="year">Este Año</option>
          </select>
          <button className="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors">
            Exportar Reporte
          </button>
        </div>
      </div>

      {/* Stats Grid */}
      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
      >
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <motion.div
              key={index}
              variants={item}
              className="bg-white rounded-xl shadow-sm border border-gray-200 p-6"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">{stat.title}</p>
                  <p className="text-2xl font-bold text-gray-900 mt-1">
                    {stat.value}
                  </p>
                  <div className="flex items-center mt-2">
                    <span className={`text-sm font-medium ${
                      stat.trend === 'up' ? 'text-green-600' : 'text-red-600'
                    }`}>
                      {stat.change}
                    </span>
                    <span className="text-sm text-gray-500 ml-2">vs mes anterior</span>
                  </div>
                </div>
                <div className={`p-3 rounded-lg ${stat.bgColor}`}>
                  <Icon className={`h-6 w-6 ${stat.color}`} />
                </div>
              </div>
            </motion.div>
          );
        })}
      </motion.div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Line Chart */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 }}
          className="bg-white rounded-xl shadow-sm border border-gray-200 p-6"
        >
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900">
              Tendencia de Crecimiento
            </h3>
            <BarChart3 className="h-5 w-5 text-gray-400" />
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={monthlyData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Area
                type="monotone"
                dataKey="estudiantes"
                stackId="1"
                stroke="#3B82F6"
                fill="#93C5FD"
              />
              <Area
                type="monotone"
                dataKey="completados"
                stackId="1"
                stroke="#10B981"
                fill="#86EFAC"
              />
            </AreaChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Pie Chart */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3 }}
          className="bg-white rounded-xl shadow-sm border border-gray-200 p-6"
        >
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900">
              Distribución por Programa
            </h3>
            <Target className="h-5 w-5 text-gray-400" />
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={programDistribution}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                outerRadius={100}
                fill="#8884d8"
                dataKey="value"
              >
                {programDistribution.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </motion.div>
      </div>

      {/* Bottom Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Activity */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.4 }}
          className="bg-white rounded-xl shadow-sm border border-gray-200 p-6"
        >
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900">
              Actividad Reciente
            </h3>
            <Activity className="h-5 w-5 text-gray-400" />
          </div>
          <div className="space-y-4">
            {recentActivities.map((activity) => {
              const Icon = activity.icon;
              return (
                <div key={activity.id} className="flex items-start gap-3">
                  <div className={`p-2 rounded-lg bg-gray-50`}>
                    <Icon className={`h-4 w-4 ${activity.color}`} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm text-gray-900">{activity.message}</p>
                    <p className="text-xs text-gray-500 mt-1">{activity.time}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </motion.div>

        {/* Upcoming Events */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.5 }}
          className="bg-white rounded-xl shadow-sm border border-gray-200 p-6"
        >
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900">
              Próximos Eventos
            </h3>
            <Calendar className="h-5 w-5 text-gray-400" />
          </div>
          <div className="space-y-4">
            {upcomingEvents.map((event) => (
              <div key={event.id} className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg">
                <div className="flex-shrink-0">
                  <div className="text-center">
                    <p className="text-xs text-gray-500">
                      {event.date.split(' ')[1]}
                    </p>
                    <p className="text-xl font-bold text-gray-900">
                      {event.date.split(' ')[0]}
                    </p>
                  </div>
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className="text-sm font-medium text-gray-900">
                    {event.title}
                  </h4>
                  <p className="text-xs text-gray-500 mt-1">
                    {event.time} • {event.location}
                  </p>
                </div>
                <div>
                  <span className={`px-2 py-1 text-xs rounded-full ${
                    event.type === 'event' ? 'bg-blue-100 text-blue-700' :
                    event.type === 'evaluation' ? 'bg-yellow-100 text-yellow-700' :
                    'bg-green-100 text-green-700'
                  }`}>
                    {event.type === 'event' ? 'Evento' :
                     event.type === 'evaluation' ? 'Evaluación' :
                     'Capacitación'}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}

export default Dashboard;
