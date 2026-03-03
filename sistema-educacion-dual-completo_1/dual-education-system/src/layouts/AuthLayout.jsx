import React from 'react';
import { Outlet, Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { GraduationCap, BookOpen, Users, Building2 } from 'lucide-react';
import { motion } from 'framer-motion';

function AuthLayout() {
  const { user } = useAuth();

  if (user) {
    return <Navigate to="/dashboard" replace />;
  }

  const features = [
    { icon: GraduationCap, text: 'Gestión integral de estudiantes duales' },
    { icon: Building2, text: 'Conexión con unidades económicas' },
    { icon: Users, text: 'Seguimiento de mentores y tutores' },
    { icon: BookOpen, text: 'Evaluación y reportes automatizados' }
  ];

  return (
    <div className="min-h-screen flex">
      {/* Left Panel - Form */}
      <div className="flex-1 flex items-center justify-center px-4 sm:px-6 lg:px-8">
        <div className="max-w-md w-full space-y-8">
          <Outlet />
        </div>
      </div>

      {/* Right Panel - Branding */}
      <div className="hidden lg:flex lg:flex-1 bg-gradient-to-br from-primary-600 to-primary-800 text-white">
        <div className="flex-1 flex flex-col justify-center px-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="mb-8">
              <div className="flex items-center gap-3 mb-4">
                <GraduationCap className="h-12 w-12" />
                <h1 className="text-4xl font-bold">Educación Dual</h1>
              </div>
              <p className="text-xl text-primary-100">
                Sistema de Gestión Integral
              </p>
            </div>

            <div className="space-y-4">
              {features.map((feature, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 + 0.3 }}
                  className="flex items-center gap-3"
                >
                  <feature.icon className="h-5 w-5 text-primary-200" />
                  <span className="text-primary-50">{feature.text}</span>
                </motion.div>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8 }}
              className="mt-12 pt-8 border-t border-primary-500"
            >
              <p className="text-sm text-primary-200">
                Estado de México • 2024
              </p>
              <p className="text-xs text-primary-300 mt-2">
                Desarrollado conforme al Manual Operativo de Educación Dual
              </p>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}

export default AuthLayout;
