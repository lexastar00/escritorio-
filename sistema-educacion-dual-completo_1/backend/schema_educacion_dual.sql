-- ===============================================
-- BASE DE DATOS: SISTEMA DE EDUCACIÓN DUAL
-- Estado de México
-- ===============================================

-- Crear la base de datos
CREATE DATABASE educacion_dual_edomex
    WITH 
    ENCODING = 'UTF8'
    LC_COLLATE = 'es_MX.UTF-8'
    LC_CTYPE = 'es_MX.UTF-8'
    TEMPLATE = template0;

\c educacion_dual_edomex

-- Extensiones útiles
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pg_trgm"; -- Para búsquedas de texto eficientes

-- ===============================================
-- ESQUEMAS
-- ===============================================
CREATE SCHEMA IF NOT EXISTS catalogs;
CREATE SCHEMA IF NOT EXISTS institutions;
CREATE SCHEMA IF NOT EXISTS companies;
CREATE SCHEMA IF NOT EXISTS students;
CREATE SCHEMA IF NOT EXISTS mentors;
CREATE SCHEMA IF NOT EXISTS programs;
CREATE SCHEMA IF NOT EXISTS evaluations;
CREATE SCHEMA IF NOT EXISTS reports;

-- ===============================================
-- TABLAS DE CATÁLOGOS
-- ===============================================

-- Tipos educativos
CREATE TABLE catalogs.tipo_educativo (
    id_tipo_educativo SERIAL PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL UNIQUE,
    descripcion TEXT,
    activo BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Subsistemas educativos
CREATE TABLE catalogs.subsistema (
    id_subsistema SERIAL PRIMARY KEY,
    nombre VARCHAR(150) NOT NULL UNIQUE,
    siglas VARCHAR(20),
    id_tipo_educativo INTEGER REFERENCES catalogs.tipo_educativo(id_tipo_educativo),
    activo BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Programas educativos
CREATE TABLE catalogs.programa_educativo (
    id_programa_educativo SERIAL PRIMARY KEY,
    nombre VARCHAR(200) NOT NULL,
    clave VARCHAR(50) UNIQUE,
    id_subsistema INTEGER REFERENCES catalogs.subsistema(id_subsistema),
    duracion_semestres INTEGER,
    duracion_cuatrimestres INTEGER,
    modalidad VARCHAR(50),
    activo BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Competencias profesionales
CREATE TABLE catalogs.competencia_profesional (
    id_competencia SERIAL PRIMARY KEY,
    codigo VARCHAR(50) UNIQUE,
    nombre VARCHAR(300) NOT NULL,
    descripcion TEXT,
    tipo VARCHAR(50), -- genérica, disciplinar, profesional
    activo BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Relación programa-competencias
CREATE TABLE catalogs.programa_competencia (
    id_programa_competencia SERIAL PRIMARY KEY,
    id_programa_educativo INTEGER REFERENCES catalogs.programa_educativo(id_programa_educativo),
    id_competencia INTEGER REFERENCES catalogs.competencia_profesional(id_competencia),
    cuatrimestre_semestre INTEGER,
    asignatura VARCHAR(200),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    UNIQUE(id_programa_educativo, id_competencia, cuatrimestre_semestre)
);

-- Actividades de aprendizaje
CREATE TABLE catalogs.actividad_aprendizaje (
    id_actividad SERIAL PRIMARY KEY,
    id_competencia INTEGER REFERENCES catalogs.competencia_profesional(id_competencia),
    descripcion TEXT NOT NULL,
    tipo VARCHAR(100), -- teórica, práctica, proyecto
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Estados y municipios
CREATE TABLE catalogs.estado (
    id_estado SERIAL PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL UNIQUE,
    abreviatura VARCHAR(10)
);

CREATE TABLE catalogs.municipio (
    id_municipio SERIAL PRIMARY KEY,
    id_estado INTEGER REFERENCES catalogs.estado(id_estado),
    nombre VARCHAR(150) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ===============================================
-- INSTITUCIONES EDUCATIVAS
-- ===============================================

CREATE TABLE institutions.institucion_educativa (
    id_institucion SERIAL PRIMARY KEY,
    clave_institucion VARCHAR(50) UNIQUE NOT NULL,
    nombre VARCHAR(300) NOT NULL,
    id_subsistema INTEGER REFERENCES catalogs.subsistema(id_subsistema),
    id_municipio INTEGER REFERENCES catalogs.municipio(id_municipio),
    direccion TEXT,
    telefono VARCHAR(20),
    email VARCHAR(150),
    sitio_web VARCHAR(200),
    director_nombre VARCHAR(200),
    director_email VARCHAR(150),
    director_telefono VARCHAR(20),
    activo BOOLEAN DEFAULT TRUE,
    fecha_registro TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Programas que ofrece cada institución
CREATE TABLE institutions.institucion_programa (
    id_institucion_programa SERIAL PRIMARY KEY,
    id_institucion INTEGER REFERENCES institutions.institucion_educativa(id_institucion),
    id_programa_educativo INTEGER REFERENCES catalogs.programa_educativo(id_programa_educativo),
    fecha_inicio DATE,
    activo BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    UNIQUE(id_institucion, id_programa_educativo)
);

-- ===============================================
-- UNIDADES ECONÓMICAS (EMPRESAS)
-- ===============================================

CREATE TABLE companies.unidad_economica (
    id_unidad_economica SERIAL PRIMARY KEY,
    razon_social VARCHAR(300) NOT NULL,
    rfc VARCHAR(13) UNIQUE NOT NULL,
    giro_empresarial VARCHAR(200),
    sector VARCHAR(100), -- público, privado, social
    id_municipio INTEGER REFERENCES catalogs.municipio(id_municipio),
    domicilio TEXT,
    telefono VARCHAR(20),
    email VARCHAR(150),
    sitio_web VARCHAR(200),
    num_empleados INTEGER,
    representante_nombre VARCHAR(200),
    representante_cargo VARCHAR(100),
    representante_telefono VARCHAR(20),
    representante_email VARCHAR(150),
    activo BOOLEAN DEFAULT TRUE,
    fecha_registro TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Evaluación de la UE (Anexo 2.1)
CREATE TABLE companies.evaluacion_ue (
    id_evaluacion_ue SERIAL PRIMARY KEY,
    id_unidad_economica INTEGER REFERENCES companies.unidad_economica(id_unidad_economica),
    id_institucion INTEGER REFERENCES institutions.institucion_educativa(id_institucion),
    fecha_evaluacion DATE NOT NULL,
    periodo VARCHAR(20),
    
    -- Sección 1: Situación Legal (max 5 pts)
    legal_constituida_registrada INTEGER CHECK (legal_constituida_registrada BETWEEN 0 AND 4),
    legal_convenio_especifico INTEGER CHECK (legal_convenio_especifico BETWEEN 0 AND 4),
    legal_convenio_aprendizaje INTEGER CHECK (legal_convenio_aprendizaje BETWEEN 0 AND 4),
    legal_convenio_marco INTEGER CHECK (legal_convenio_marco BETWEEN 0 AND 4),
    total_legal INTEGER,
    
    -- Sección 2: Situación Educativa/Formativa (max 5 pts)
    edu_personal_capacitado INTEGER CHECK (edu_personal_capacitado BETWEEN 0 AND 4),
    edu_areas_especializadas INTEGER CHECK (edu_areas_especializadas BETWEEN 0 AND 4),
    edu_mentor_designado INTEGER CHECK (edu_mentor_designado BETWEEN 0 AND 4),
    edu_plan_formacion INTEGER CHECK (edu_plan_formacion BETWEEN 0 AND 4),
    edu_capacidad_anual INTEGER CHECK (edu_capacidad_anual BETWEEN 0 AND 4),
    edu_puestos_aprendizaje INTEGER CHECK (edu_puestos_aprendizaje BETWEEN 0 AND 4),
    total_educativa INTEGER,
    
    -- Sección 3: Factores Socioeconómicos (max 5 pts)
    socio_apoyo_economico INTEGER CHECK (socio_apoyo_economico BETWEEN 0 AND 4),
    socio_distancia_20km INTEGER CHECK (socio_distancia_20km BETWEEN 0 AND 4),
    socio_actividades_seguras INTEGER CHECK (socio_actividades_seguras BETWEEN 0 AND 4),
    total_socioeconomica INTEGER,
    
    -- Totales y resultado
    puntaje_total INTEGER,
    porcentaje DECIMAL(5,2),
    categoria VARCHAR(50), -- Alta/Media/Baja Vulnerabilidad
    resultado VARCHAR(20), -- Apta/No Apta
    
    evaluador_nombre VARCHAR(200),
    evaluador_cargo VARCHAR(100),
    observaciones TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Índice para búsquedas rápidas
CREATE INDEX idx_eval_ue_fecha ON companies.evaluacion_ue(fecha_evaluacion);
CREATE INDEX idx_eval_ue_resultado ON companies.evaluacion_ue(resultado);

-- ===============================================
-- CONVENIOS
-- ===============================================

CREATE TABLE companies.convenio_marco (
    id_convenio_marco SERIAL PRIMARY KEY,
    id_unidad_economica INTEGER REFERENCES companies.unidad_economica(id_unidad_economica),
    id_institucion INTEGER REFERENCES institutions.institucion_educativa(id_institucion),
    numero_convenio VARCHAR(100) UNIQUE,
    fecha_firma DATE NOT NULL,
    fecha_inicio DATE,
    fecha_termino DATE,
    vigencia_anios INTEGER,
    objeto TEXT,
    archivo_documento VARCHAR(500), -- ruta al PDF
    estatus VARCHAR(50) DEFAULT 'vigente', -- vigente, vencido, cancelado
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE companies.convenio_especifico (
    id_convenio_especifico SERIAL PRIMARY KEY,
    id_convenio_marco INTEGER REFERENCES companies.convenio_marco(id_convenio_marco),
    id_programa_educativo INTEGER REFERENCES catalogs.programa_educativo(id_programa_educativo),
    numero_convenio VARCHAR(100) UNIQUE,
    fecha_firma DATE NOT NULL,
    fecha_inicio DATE,
    fecha_termino DATE,
    num_estudiantes_comprometidos INTEGER,
    tiempo_formacion_meses INTEGER,
    archivo_documento VARCHAR(500),
    estatus VARCHAR(50) DEFAULT 'vigente',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ===============================================
-- ESTUDIANTES
-- ===============================================

CREATE TABLE students.estudiante (
    id_estudiante SERIAL PRIMARY KEY,
    numero_control VARCHAR(50) UNIQUE NOT NULL,
    curp VARCHAR(18) UNIQUE,
    nombre VARCHAR(100) NOT NULL,
    apellido_paterno VARCHAR(100) NOT NULL,
    apellido_materno VARCHAR(100),
    fecha_nacimiento DATE,
    genero VARCHAR(20),
    telefono VARCHAR(20),
    email VARCHAR(150),
    id_municipio INTEGER REFERENCES catalogs.municipio(id_municipio),
    direccion TEXT,
    
    -- Datos académicos
    id_institucion INTEGER REFERENCES institutions.institucion_educativa(id_institucion),
    id_programa_educativo INTEGER REFERENCES catalogs.programa_educativo(id_programa_educativo),
    semestre_actual INTEGER,
    cuatrimestre_actual INTEGER,
    promedio DECIMAL(4,2),
    estatus_academico VARCHAR(50), -- regular, irregular, baja
    
    -- Datos para ED
    interesado_ed BOOLEAN DEFAULT FALSE,
    fecha_registro_interes DATE,
    
    activo BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Índices para optimizar búsquedas
CREATE INDEX idx_estudiante_institucion ON students.estudiante(id_institucion);
CREATE INDEX idx_estudiante_programa ON students.estudiante(id_programa_educativo);
CREATE INDEX idx_estudiante_curp ON students.estudiante(curp);

-- Evaluación psicométrica (Anexo 3.1)
CREATE TABLE students.evaluacion_psicometrica (
    id_evaluacion_psico SERIAL PRIMARY KEY,
    id_estudiante INTEGER REFERENCES students.estudiante(id_estudiante),
    fecha_evaluacion DATE NOT NULL,
    periodo VARCHAR(20),
    
    -- Aspectos evaluados (escala 1-5)
    personalidad INTEGER CHECK (personalidad BETWEEN 1 AND 5),
    actitud INTEGER CHECK (actitud BETWEEN 1 AND 5),
    liderazgo INTEGER CHECK (liderazgo BETWEEN 1 AND 5),
    habitos_estudio INTEGER CHECK (habitos_estudio BETWEEN 1 AND 5),
    resolucion_problemas INTEGER CHECK (resolucion_problemas BETWEEN 1 AND 5),
    inteligencia_emocional INTEGER CHECK (inteligencia_emocional BETWEEN 1 AND 5),
    dominio_segunda_lengua INTEGER CHECK (dominio_segunda_lengua BETWEEN 1 AND 5),
    manejo_recursos_informaticos INTEGER CHECK (manejo_recursos_informaticos BETWEEN 1 AND 5),
    
    puntaje_total INTEGER,
    recomendacion VARCHAR(50), -- recomendable, posible, no recomendable
    comentarios_evaluador TEXT,
    areas_oportunidad TEXT,
    
    evaluador_nombre VARCHAR(200),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Padrón de preseleccionados (Anexo 3.2)
CREATE TABLE students.padron_preseleccionados (
    id_padron_preseleccion SERIAL PRIMARY KEY,
    id_estudiante INTEGER REFERENCES students.estudiante(id_estudiante),
    id_programa_educativo INTEGER REFERENCES catalogs.programa_educativo(id_programa_educativo),
    fecha_preseleccion DATE NOT NULL,
    periodo VARCHAR(20),
    resultado_evaluacion VARCHAR(50), -- posible, recomendable, ampliamente recomendable
    fecha_incorporacion_padron DATE,
    estatus VARCHAR(50) DEFAULT 'preseleccionado', -- preseleccionado, asignado, rechazado
    observaciones TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ===============================================
-- ESTUDIANTES DUALES (Asignados)
-- ===============================================

CREATE TABLE students.estudiante_dual (
    id_estudiante_dual SERIAL PRIMARY KEY,
    id_estudiante INTEGER REFERENCES students.estudiante(id_estudiante),
    id_unidad_economica INTEGER REFERENCES companies.unidad_economica(id_unidad_economica),
    id_convenio_especifico INTEGER REFERENCES companies.convenio_especifico(id_convenio_especifico),
    
    fecha_inicio DATE NOT NULL,
    fecha_termino_estimada DATE,
    fecha_termino_real DATE,
    
    -- Tipo de plan
    tipo_plan VARCHAR(50), -- rotación, proyecto
    
    estatus VARCHAR(50) DEFAULT 'activo', -- activo, completado, baja, suspendido
    motivo_baja TEXT,
    
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Convenio de aprendizaje individual (Anexo 5.3)
CREATE TABLE students.convenio_aprendizaje (
    id_convenio_aprendizaje SERIAL PRIMARY KEY,
    id_estudiante_dual INTEGER REFERENCES students.estudiante_dual(id_estudiante_dual),
    numero_convenio VARCHAR(100) UNIQUE,
    fecha_firma DATE NOT NULL,
    
    -- Partes firmantes
    estudiante_firma BOOLEAN DEFAULT FALSE,
    ue_firma BOOLEAN DEFAULT FALSE,
    ie_firma BOOLEAN DEFAULT FALSE,
    tutor_firma BOOLEAN DEFAULT FALSE,
    
    archivo_documento VARCHAR(500),
    estatus VARCHAR(50) DEFAULT 'vigente',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ===============================================
-- MENTORES
-- ===============================================

CREATE TABLE mentors.mentor_academico (
    id_mentor_academico SERIAL PRIMARY KEY,
    id_institucion INTEGER REFERENCES institutions.institucion_educativa(id_institucion),
    nombre VARCHAR(100) NOT NULL,
    apellido_paterno VARCHAR(100) NOT NULL,
    apellido_materno VARCHAR(100),
    rfc VARCHAR(13),
    email VARCHAR(150),
    telefono VARCHAR(20),
    
    -- Formación
    nivel_estudios VARCHAR(100),
    area_especialidad VARCHAR(200),
    experiencia_profesional TEXT,
    
    -- Capacitación ED
    capacitado_ed BOOLEAN DEFAULT FALSE,
    fecha_capacitacion DATE,
    tipo_capacitacion VARCHAR(100),
    
    activo BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE mentors.mentor_ue (
    id_mentor_ue SERIAL PRIMARY KEY,
    id_unidad_economica INTEGER REFERENCES companies.unidad_economica(id_unidad_economica),
    nombre VARCHAR(100) NOT NULL,
    apellido_paterno VARCHAR(100) NOT NULL,
    apellido_materno VARCHAR(100),
    cargo VARCHAR(100),
    email VARCHAR(150),
    telefono VARCHAR(20),
    
    -- Formación
    nivel_estudios VARCHAR(100),
    area_especialidad VARCHAR(200),
    experiencia_profesional TEXT,
    
    -- Capacitación ED
    capacitado_ed BOOLEAN DEFAULT FALSE,
    fecha_capacitacion DATE,
    capacitado_por_mentor_academico INTEGER REFERENCES mentors.mentor_academico(id_mentor_academico),
    
    activo BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Asignación de mentores a estudiantes duales
CREATE TABLE mentors.asignacion_mentores (
    id_asignacion SERIAL PRIMARY KEY,
    id_estudiante_dual INTEGER REFERENCES students.estudiante_dual(id_estudiante_dual),
    id_mentor_academico INTEGER REFERENCES mentors.mentor_academico(id_mentor_academico),
    id_mentor_ue INTEGER REFERENCES mentors.mentor_ue(id_mentor_ue),
    fecha_asignacion DATE NOT NULL,
    fecha_fin DATE,
    activo BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ===============================================
-- PLANES DE FORMACIÓN
-- ===============================================

-- Plan de formación (Anexo 5.1 Superior / 5.1 Medio Superior)
CREATE TABLE programs.plan_formacion (
    id_plan_formacion SERIAL PRIMARY KEY,
    id_estudiante_dual INTEGER REFERENCES students.estudiante_dual(id_estudiante_dual),
    nombre_plan VARCHAR(300),
    tipo_plan VARCHAR(50), -- rotación, proyecto
    descripcion TEXT,
    
    fecha_elaboracion DATE NOT NULL,
    fecha_inicio DATE,
    fecha_termino DATE,
    duracion_periodos INTEGER,
    
    elaborado_por_mentor_ue INTEGER REFERENCES mentors.mentor_ue(id_mentor_ue),
    elaborado_por_mentor_academico INTEGER REFERENCES mentors.mentor_academico(id_mentor_academico),
    
    estatus VARCHAR(50) DEFAULT 'activo', -- activo, completado, cancelado
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Competencias del plan
CREATE TABLE programs.plan_competencias (
    id_plan_competencia SERIAL PRIMARY KEY,
    id_plan_formacion INTEGER REFERENCES programs.plan_formacion(id_plan_formacion),
    id_competencia INTEGER REFERENCES catalogs.competencia_profesional(id_competencia),
    asignaturas TEXT,
    orden INTEGER,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Actividades del plan
CREATE TABLE programs.plan_actividades (
    id_plan_actividad SERIAL PRIMARY KEY,
    id_plan_formacion INTEGER REFERENCES programs.plan_formacion(id_plan_formacion),
    id_plan_competencia INTEGER REFERENCES programs.plan_competencias(id_plan_competencia),
    descripcion TEXT NOT NULL,
    horas_dedicacion INTEGER,
    evidencias_esperadas TEXT,
    lugar_realizacion VARCHAR(100), -- IE, UE
    escala_ponderacion VARCHAR(50),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Puestos de aprendizaje (para medio superior - rotación)
CREATE TABLE programs.puesto_aprendizaje (
    id_puesto_aprendizaje SERIAL PRIMARY KEY,
    id_plan_formacion INTEGER REFERENCES programs.plan_formacion(id_plan_formacion),
    nombre_puesto VARCHAR(200) NOT NULL,
    nombre_unidad_economica VARCHAR(300),
    instructor_nombre VARCHAR(200),
    tiempo_formacion_semanas INTEGER,
    tiempo_autoestudio_semanas INTEGER,
    
    -- Conocimientos necesarios
    conocimientos_teoricos TEXT,
    conocimientos_procedimentales TEXT,
    conocimientos_actitudinales TEXT,
    
    orden_rotacion INTEGER,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ===============================================
-- REPORTES Y SEGUIMIENTO
-- ===============================================

-- Reporte de actividades (Anexo 5.4)
CREATE TABLE reports.reporte_actividades (
    id_reporte SERIAL PRIMARY KEY,
    numero_reporte VARCHAR(50),
    id_estudiante_dual INTEGER REFERENCES students.estudiante_dual(id_estudiante_dual),
    id_plan_formacion INTEGER REFERENCES programs.plan_formacion(id_plan_formacion),
    
    fecha_elaboracion DATE NOT NULL,
    periodo_reporte VARCHAR(100), -- "Semana 1", "Mes 1", etc.
    fecha_inicio_periodo DATE,
    fecha_fin_periodo DATE,
    
    -- Sección de competencias desarrolladas
    competencias_desarrolladas TEXT,
    asignaturas_relacionadas TEXT,
    
    -- Marco teórico o antecedentes
    marco_teorico TEXT,
    
    -- Descripción de actividades realizadas
    descripcion_actividades TEXT,
    
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Evaluación de competencias en el reporte
CREATE TABLE reports.reporte_evaluacion_competencias (
    id_reporte_evaluacion SERIAL PRIMARY KEY,
    id_reporte INTEGER REFERENCES reports.reporte_actividades(id_reporte),
    id_competencia INTEGER REFERENCES catalogs.competencia_profesional(id_competencia),
    actividades TEXT,
    evidencias_productos TEXT,
    horas_dedicacion INTEGER,
    nivel_desempeno INTEGER CHECK (nivel_desempeno BETWEEN 1 AND 5), -- 1:Deficiente, 5:Excelente
    
    -- Evaluación por mentor de UE
    evaluado_por_mentor_ue INTEGER REFERENCES mentors.mentor_ue(id_mentor_ue),
    fecha_evaluacion_ue DATE,
    
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Seguimiento y evaluación del estudiante dual (Anexo 5.5)
CREATE TABLE evaluations.seguimiento_estudiante_dual (
    id_seguimiento SERIAL PRIMARY KEY,
    id_estudiante_dual INTEGER REFERENCES students.estudiante_dual(id_estudiante_dual),
    id_plan_formacion INTEGER REFERENCES programs.plan_formacion(id_plan_formacion),
    
    periodo VARCHAR(50),
    fecha_evaluacion DATE NOT NULL,
    
    -- Calendarización
    mes_evaluacion INTEGER,
    fecha_programada DATE,
    fecha_realizacion DATE,
    fecha_seguimiento_dual DATE,
    
    -- Matriz de evaluación de competencias
    num_competencias_evaluadas INTEGER,
    total_actividades INTEGER,
    total_evidencias INTEGER,
    total_horas_dedicacion INTEGER,
    ponderacion_actividades DECIMAL(5,2),
    
    -- Niveles de desempeño (porcentajes)
    nivel_deficiente_pct DECIMAL(5,2),
    nivel_suficiente_pct DECIMAL(5,2),
    nivel_satisfactorio_pct DECIMAL(5,2),
    nivel_destacado_pct DECIMAL(5,2),
    nivel_excelente_pct DECIMAL(5,2),
    
    -- Valores porcentuales obtenidos
    valor_deficiente DECIMAL(5,2),
    valor_suficiente DECIMAL(5,2),
    valor_satisfactorio DECIMAL(5,2),
    valor_destacado DECIMAL(5,2),
    valor_excelente DECIMAL(5,2),
    
    total_ponderacion DECIMAL(5,2),
    
    -- Firmas
    evaluado_por_mentor_academico INTEGER REFERENCES mentors.mentor_academico(id_mentor_academico),
    evaluado_por_responsable_programa VARCHAR(200),
    firma_estudiante BOOLEAN DEFAULT FALSE,
    
    observaciones TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ===============================================
-- DIFUSIÓN Y SEGUIMIENTO DEL PROGRAMA
-- ===============================================

-- Programa de difusión (Anexo 1.2)
CREATE TABLE programs.programa_difusion (
    id_programa_difusion SERIAL PRIMARY KEY,
    id_institucion INTEGER REFERENCES institutions.institucion_educativa(id_institucion),
    periodo VARCHAR(50),
    fecha_inicio DATE,
    fecha_fin DATE,
    
    objetivo TEXT,
    
    elaborado_por VARCHAR(200),
    autorizado_por VARCHAR(200),
    fecha_elaboracion DATE,
    
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Actividades de difusión
CREATE TABLE programs.actividad_difusion (
    id_actividad_difusion SERIAL PRIMARY KEY,
    id_programa_difusion INTEGER REFERENCES programs.programa_difusion(id_programa_difusion),
    
    actividad VARCHAR(300) NOT NULL,
    responsable VARCHAR(200),
    unidad_medida VARCHAR(100),
    meta INTEGER,
    presupuesto DECIMAL(12,2),
    
    -- Programación mensual
    ene BOOLEAN DEFAULT FALSE,
    feb BOOLEAN DEFAULT FALSE,
    mar BOOLEAN DEFAULT FALSE,
    abr BOOLEAN DEFAULT FALSE,
    may BOOLEAN DEFAULT FALSE,
    jun BOOLEAN DEFAULT FALSE,
    jul BOOLEAN DEFAULT FALSE,
    ago BOOLEAN DEFAULT FALSE,
    sep BOOLEAN DEFAULT FALSE,
    oct BOOLEAN DEFAULT FALSE,
    nov BOOLEAN DEFAULT FALSE,
    dic BOOLEAN DEFAULT FALSE,
    
    -- Realización mensual
    ene_real BOOLEAN DEFAULT FALSE,
    feb_real BOOLEAN DEFAULT FALSE,
    mar_real BOOLEAN DEFAULT FALSE,
    abr_real BOOLEAN DEFAULT FALSE,
    may_real BOOLEAN DEFAULT FALSE,
    jun_real BOOLEAN DEFAULT FALSE,
    jul_real BOOLEAN DEFAULT FALSE,
    ago_real BOOLEAN DEFAULT FALSE,
    sep_real BOOLEAN DEFAULT FALSE,
    oct_real BOOLEAN DEFAULT FALSE,
    nov_real BOOLEAN DEFAULT FALSE,
    dic_real BOOLEAN DEFAULT FALSE,
    
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Registro de UE interesadas (Anexo 1.3A)
CREATE TABLE programs.registro_ue_interesadas (
    id_registro_ue SERIAL PRIMARY KEY,
    fecha_registro DATE NOT NULL,
    lugar_entrevista VARCHAR(300),
    folio VARCHAR(50) UNIQUE,
    
    -- Datos de la UE
    id_unidad_economica INTEGER REFERENCES companies.unidad_economica(id_unidad_economica),
    
    -- Participación anterior
    participo_anteriormente BOOLEAN,
    motivo_no_participacion TEXT,
    
    -- Interés actual
    ue_interesada BOOLEAN,
    num_estudiantes_recibir INTEGER,
    motivos_no_interes TEXT,
    
    entrevistador VARCHAR(200),
    observaciones TEXT,
    
    -- Evidencia fotográfica (rutas a archivos)
    foto_1 VARCHAR(500),
    foto_2 VARCHAR(500),
    
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Registro de estudiantes interesados (Anexo 1.3B)
CREATE TABLE programs.registro_estudiantes_interesados (
    id_registro_estudiante SERIAL PRIMARY KEY,
    id_estudiante INTEGER REFERENCES students.estudiante(id_estudiante),
    fecha_registro DATE NOT NULL,
    
    queda_claro_ed BOOLEAN,
    le_interesa_participar BOOLEAN,
    motivo_no_interes TEXT,
    
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ===============================================
-- INDICADORES Y MÉTRICAS
-- ===============================================

CREATE TABLE evaluations.indicadores_etapa (
    id_indicador SERIAL PRIMARY KEY,
    id_institucion INTEGER REFERENCES institutions.institucion_educativa(id_institucion),
    periodo VARCHAR(50),
    fecha_calculo DATE NOT NULL,
    etapa INTEGER, -- 1, 2, 3, 4, 5
    
    -- Etapa 1: Planeación y Difusión
    ue_interesadas INTEGER,
    ue_difundidas INTEGER,
    pct_ue_interesadas DECIMAL(5,2),
    
    estudiantes_interesados INTEGER,
    estudiantes_difundidos INTEGER,
    pct_estudiantes_interesados DECIMAL(5,2),
    
    -- Etapa 2: Evaluación y Selección de UE
    ue_seleccionadas INTEGER,
    ue_evaluadas INTEGER,
    pct_ue_seleccionadas DECIMAL(5,2),
    
    -- Etapa 3: Preselección y Selección de Estudiantes
    estudiantes_preseleccionados INTEGER,
    solicitudes_cumplen_requisitos INTEGER,
    pct_estudiantes_preseleccionados DECIMAL(5,2),
    
    estudiantes_seleccionados INTEGER,
    estudiantes_preseleccionados_base INTEGER,
    pct_estudiantes_seleccionados DECIMAL(5,2),
    
    -- Etapa 4: Designación y Capacitación de Mentores
    mentores_academicos_capacitados INTEGER,
    total_mentores_academicos INTEGER,
    pct_mentores_academicos_capacitados DECIMAL(5,2),
    
    mentores_ue_capacitados INTEGER,
    total_mentores_ue INTEGER,
    pct_mentores_ue_capacitados DECIMAL(5,2),
    
    -- Etapa 5: Plan de Formación, Seguimiento y Evaluación
    egresados_dual INTEGER,
    estudiantes_dual INTEGER,
    pct_egresados_dual DECIMAL(5,2),
    
    egresados_dual_contratados INTEGER,
    total_egresados_dual INTEGER,
    pct_egresados_contratados DECIMAL(5,2),
    
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ===============================================
-- AUDITORÍA Y LOGS
-- ===============================================

CREATE TABLE audit.log_cambios (
    id_log SERIAL PRIMARY KEY,
    tabla VARCHAR(100) NOT NULL,
    id_registro INTEGER,
    operacion VARCHAR(20), -- INSERT, UPDATE, DELETE
    usuario VARCHAR(150),
    fecha_operacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    datos_anteriores JSONB,
    datos_nuevos JSONB,
    ip_address INET
);

-- ===============================================
-- FUNCIONES Y TRIGGERS
-- ===============================================

-- Función para actualizar updated_at
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = CURRENT_TIMESTAMP;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Aplicar trigger a tablas relevantes
CREATE TRIGGER update_institucion_updated_at BEFORE UPDATE ON institutions.institucion_educativa
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_ue_updated_at BEFORE UPDATE ON companies.unidad_economica
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_estudiante_updated_at BEFORE UPDATE ON students.estudiante
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_estudiante_dual_updated_at BEFORE UPDATE ON students.estudiante_dual
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- Función para calcular total de evaluación UE
CREATE OR REPLACE FUNCTION calcular_total_evaluacion_ue()
RETURNS TRIGGER AS $$
BEGIN
    NEW.total_legal := COALESCE(NEW.legal_constituida_registrada, 0) + 
                       COALESCE(NEW.legal_convenio_especifico, 0) + 
                       COALESCE(NEW.legal_convenio_aprendizaje, 0) + 
                       COALESCE(NEW.legal_convenio_marco, 0);
    
    NEW.total_educativa := COALESCE(NEW.edu_personal_capacitado, 0) + 
                           COALESCE(NEW.edu_areas_especializadas, 0) + 
                           COALESCE(NEW.edu_mentor_designado, 0) + 
                           COALESCE(NEW.edu_plan_formacion, 0) + 
                           COALESCE(NEW.edu_capacidad_anual, 0) + 
                           COALESCE(NEW.edu_puestos_aprendizaje, 0);
    
    NEW.total_socioeconomica := COALESCE(NEW.socio_apoyo_economico, 0) + 
                                COALESCE(NEW.socio_distancia_20km, 0) + 
                                COALESCE(NEW.socio_actividades_seguras, 0);
    
    NEW.puntaje_total := NEW.total_legal + NEW.total_educativa + NEW.total_socioeconomica;
    
    -- Calcular porcentaje (máximo 100 puntos posible basado en el anexo)
    NEW.porcentaje := (NEW.puntaje_total::DECIMAL / 100) * 100;
    
    -- Determinar categoría según rangos del manual
    IF NEW.porcentaje >= 0 AND NEW.porcentaje <= 46 THEN
        NEW.categoria := 'Alta Vulnerabilidad';
        NEW.resultado := 'No Apta';
    ELSIF NEW.porcentaje >= 47 AND NEW.porcentaje <= 66 THEN
        NEW.categoria := 'Media Vulnerabilidad';
        NEW.resultado := 'Apta';
    ELSIF NEW.porcentaje >= 67 AND NEW.porcentaje <= 100 THEN
        NEW.categoria := 'Baja Vulnerabilidad';
        NEW.resultado := 'Apta';
    END IF;
    
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trigger_calcular_evaluacion_ue 
BEFORE INSERT OR UPDATE ON companies.evaluacion_ue
FOR EACH ROW EXECUTE FUNCTION calcular_total_evaluacion_ue();

-- ===============================================
-- VISTAS ÚTILES
-- ===============================================

-- Vista de estudiantes duales activos con toda su información
CREATE OR REPLACE VIEW reports.v_estudiantes_duales_completo AS
SELECT 
    ed.id_estudiante_dual,
    e.numero_control,
    e.nombre,
    e.apellido_paterno,
    e.apellido_materno,
    e.email,
    e.telefono,
    
    ie.nombre AS institucion,
    pe.nombre AS programa_educativo,
    
    ue.razon_social AS empresa,
    ue.giro_empresarial,
    
    ma.nombre || ' ' || ma.apellido_paterno AS mentor_academico,
    mu.nombre || ' ' || mu.apellido_paterno AS mentor_ue,
    
    ed.fecha_inicio,
    ed.fecha_termino_estimada,
    ed.estatus,
    
    pf.nombre_plan,
    pf.tipo_plan
    
FROM students.estudiante_dual ed
INNER JOIN students.estudiante e ON ed.id_estudiante = e.id_estudiante
INNER JOIN institutions.institucion_educativa ie ON e.id_institucion = ie.id_institucion
INNER JOIN catalogs.programa_educativo pe ON e.id_programa_educativo = pe.id_programa_educativo
INNER JOIN companies.unidad_economica ue ON ed.id_unidad_economica = ue.id_unidad_economica
LEFT JOIN mentors.asignacion_mentores am ON ed.id_estudiante_dual = am.id_estudiante_dual AND am.activo = TRUE
LEFT JOIN mentors.mentor_academico ma ON am.id_mentor_academico = ma.id_mentor_academico
LEFT JOIN mentors.mentor_ue mu ON am.id_mentor_ue = mu.id_mentor_ue
LEFT JOIN programs.plan_formacion pf ON ed.id_estudiante_dual = pf.id_estudiante_dual AND pf.estatus = 'activo';

-- Vista de indicadores generales
CREATE OR REPLACE VIEW reports.v_indicadores_generales AS
SELECT 
    i.nombre AS institucion,
    COUNT(DISTINCT ed.id_estudiante_dual) AS total_estudiantes_duales,
    COUNT(DISTINCT CASE WHEN ed.estatus = 'activo' THEN ed.id_estudiante_dual END) AS estudiantes_activos,
    COUNT(DISTINCT CASE WHEN ed.estatus = 'completado' THEN ed.id_estudiante_dual END) AS estudiantes_completados,
    COUNT(DISTINCT ue.id_unidad_economica) AS total_empresas_vinculadas,
    COUNT(DISTINCT ma.id_mentor_academico) AS total_mentores_academicos,
    COUNT(DISTINCT mu.id_mentor_ue) AS total_mentores_ue
FROM institutions.institucion_educativa i
LEFT JOIN students.estudiante e ON i.id_institucion = e.id_institucion
LEFT JOIN students.estudiante_dual ed ON e.id_estudiante = ed.id_estudiante
LEFT JOIN companies.unidad_economica ue ON ed.id_unidad_economica = ue.id_unidad_economica
LEFT JOIN mentors.mentor_academico ma ON i.id_institucion = ma.id_institucion AND ma.activo = TRUE
LEFT JOIN mentors.asignacion_mentores am ON ed.id_estudiante_dual = am.id_estudiante_dual
LEFT JOIN mentors.mentor_ue mu ON am.id_mentor_ue = mu.id_mentor_ue AND mu.activo = TRUE
GROUP BY i.id_institucion, i.nombre;

-- ===============================================
-- ÍNDICES ADICIONALES PARA OPTIMIZACIÓN
-- ===============================================

-- Índices para búsquedas frecuentes
CREATE INDEX idx_estudiante_dual_estatus ON students.estudiante_dual(estatus);
CREATE INDEX idx_estudiante_dual_fechas ON students.estudiante_dual(fecha_inicio, fecha_termino_estimada);
CREATE INDEX idx_unidad_economica_activo ON companies.unidad_economica(activo);
CREATE INDEX idx_convenio_marco_estatus ON companies.convenio_marco(estatus);
CREATE INDEX idx_reporte_actividades_periodo ON reports.reporte_actividades(periodo_reporte);

-- Índices para relaciones frecuentes
CREATE INDEX idx_asignacion_mentores_estudiante ON mentors.asignacion_mentores(id_estudiante_dual);
CREATE INDEX idx_plan_formacion_estudiante ON programs.plan_formacion(id_estudiante_dual);

-- Índices de texto para búsquedas
CREATE INDEX idx_ue_razon_social_trgm ON companies.unidad_economica USING gin(razon_social gin_trgm_ops);
CREATE INDEX idx_estudiante_nombre_trgm ON students.estudiante USING gin((nombre || ' ' || apellido_paterno || ' ' || apellido_materno) gin_trgm_ops);

-- ===============================================
-- COMENTARIOS EN TABLAS
-- ===============================================

COMMENT ON SCHEMA catalogs IS 'Catálogos generales del sistema';
COMMENT ON SCHEMA institutions IS 'Instituciones educativas y sus programas';
COMMENT ON SCHEMA companies IS 'Unidades económicas (empresas) y convenios';
COMMENT ON SCHEMA students IS 'Estudiantes, evaluaciones y asignaciones';
COMMENT ON SCHEMA mentors IS 'Mentores académicos y de unidades económicas';
COMMENT ON SCHEMA programs IS 'Planes de formación y programas de difusión';
COMMENT ON SCHEMA evaluations IS 'Evaluaciones y seguimiento';
COMMENT ON SCHEMA reports IS 'Reportes y actividades';

COMMENT ON TABLE companies.evaluacion_ue IS 'Evaluación de Unidades Económicas según Anexo 2.1 del manual';
COMMENT ON TABLE students.evaluacion_psicometrica IS 'Evaluación psicométrica de estudiantes según Anexo 3.1';
COMMENT ON TABLE students.padron_preseleccionados IS 'Padrón de estudiantes preseleccionados según Anexo 3.2';
COMMENT ON TABLE programs.plan_formacion IS 'Planes de formación según Anexo 5.1';
COMMENT ON TABLE reports.reporte_actividades IS 'Reportes de actividades según Anexo 5.4';
COMMENT ON TABLE evaluations.seguimiento_estudiante_dual IS 'Seguimiento y evaluación según Anexo 5.5';

-- ===============================================
-- DATOS INICIALES (CATÁLOGOS)
-- ===============================================

-- Tipos educativos
INSERT INTO catalogs.tipo_educativo (nombre, descripcion) VALUES
('Medio Superior', 'Educación de nivel medio superior'),
('Superior', 'Educación de nivel superior');

-- Estados
INSERT INTO catalogs.estado (nombre, abreviatura) VALUES
('Estado de México', 'EDOMEX'),
('Ciudad de México', 'CDMX');

-- Municipios principales del Estado de México
INSERT INTO catalogs.municipio (id_estado, nombre) VALUES
(1, 'Toluca'),
(1, 'Naucalpan de Juárez'),
(1, 'Ecatepec de Morelos'),
(1, 'Nezahualcóyotl'),
(1, 'Tlalnepantla de Baz'),
(1, 'Atizapán de Zaragoza'),
(1, 'Cuautitlán Izcalli'),
(1, 'Texcoco'),
(1, 'Metepec'),
(1, 'Chalco');

-- ===============================================
-- PERMISOS Y ROLES (OPCIONAL)
-- ===============================================

-- Crear roles de usuario
-- CREATE ROLE ed_admin;
-- CREATE ROLE ed_institucion;
-- CREATE ROLE ed_empresa;
-- CREATE ROLE ed_consulta;

-- GRANT ALL PRIVILEGES ON ALL TABLES IN SCHEMA catalogs TO ed_admin;
-- GRANT ALL PRIVILEGES ON ALL TABLES IN SCHEMA institutions TO ed_admin;
-- GRANT ALL PRIVILEGES ON ALL TABLES IN SCHEMA companies TO ed_admin;
-- GRANT ALL PRIVILEGES ON ALL TABLES IN SCHEMA students TO ed_admin;
-- GRANT ALL PRIVILEGES ON ALL TABLES IN SCHEMA mentors TO ed_admin;
-- GRANT ALL PRIVILEGES ON ALL TABLES IN SCHEMA programs TO ed_admin;
-- GRANT ALL PRIVILEGES ON ALL TABLES IN SCHEMA evaluations TO ed_admin;
-- GRANT ALL PRIVILEGES ON ALL TABLES IN SCHEMA reports TO ed_admin;

-- ===============================================
-- FIN DEL SCRIPT
-- ===============================================
