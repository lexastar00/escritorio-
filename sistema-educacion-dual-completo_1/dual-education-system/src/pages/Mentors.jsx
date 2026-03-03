import React from 'react';
import { UserCheck, Building2, GraduationCap, Mail, Phone, Award } from 'lucide-react';

function Mentors() {
  const mentors = [
    {
      id: 1,
      name: 'Dr. Juan Pérez',
      type: 'academic',
      institution: 'Instituto Tecnológico de México',
      specialty: 'Ingeniería Industrial',
      email: 'juan.perez@itm.edu.mx',
      phone: '5551234567',
      studentsAssigned: 8,
      experience: '15 años'
    },
    {
      id: 2,
      name: 'Ing. Laura Martínez',
      type: 'company',
      institution: 'TechCorp México',
      specialty: 'Desarrollo de Software',
      email: 'laura.martinez@techcorp.mx',
      phone: '5552345678',
      studentsAssigned: 5,
      experience: '10 años'
    }
  ];

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Mentores</h1>
          <p className="mt-1 text-sm text-gray-600">
            Gestión de mentores académicos y empresariales
          </p>
        </div>
        <button className="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700">
          Nuevo Mentor
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {mentors.map(mentor => (
          <div key={mentor.id} className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="h-12 w-12 rounded-full bg-primary-100 flex items-center justify-center">
                <UserCheck className="h-6 w-6 text-primary-600" />
              </div>
              <div>
                <h3 className="font-semibold text-gray-900">{mentor.name}</h3>
                <span className={`text-xs px-2 py-1 rounded-full ${
                  mentor.type === 'academic' 
                    ? 'bg-blue-100 text-blue-700' 
                    : 'bg-green-100 text-green-700'
                }`}>
                  {mentor.type === 'academic' ? 'Académico' : 'Empresarial'}
                </span>
              </div>
            </div>
            
            <div className="space-y-2 text-sm">
              <div className="flex items-center gap-2 text-gray-600">
                {mentor.type === 'academic' ? <GraduationCap className="h-4 w-4" /> : <Building2 className="h-4 w-4" />}
                {mentor.institution}
              </div>
              <div className="flex items-center gap-2 text-gray-600">
                <Award className="h-4 w-4" />
                {mentor.specialty}
              </div>
              <div className="flex items-center gap-2 text-gray-600">
                <Mail className="h-4 w-4" />
                {mentor.email}
              </div>
              <div className="flex items-center gap-2 text-gray-600">
                <Phone className="h-4 w-4" />
                {mentor.phone}
              </div>
            </div>
            
            <div className="mt-4 pt-4 border-t border-gray-200 flex justify-between text-sm">
              <span className="text-gray-500">Estudiantes: <strong>{mentor.studentsAssigned}</strong></span>
              <span className="text-gray-500">Exp: <strong>{mentor.experience}</strong></span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Mentors;
