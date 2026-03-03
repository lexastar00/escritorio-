# Backend Educación Dual

Este es el servidor backend que conecta la aplicación frontend con la base de datos PostgreSQL.

## Configuración

Crea un archivo `.env` en la raíz del backend con:

```env
DB_USER=postgres
DB_PASSWORD=postgres
DB_HOST=localhost
DB_PORT=5432
DB_NAME=educacion_dual_edomex
PORT=3001
NODE_ENV=development
```

## Instalación y Uso

1. **Instalar dependencias:**
   ```bash
   npm install
   ```

2. **Inicializar la base de datos:**
   
   **IMPORTANTE:** Primero copia el archivo SQL al backend:
   ```powershell
   Copy-Item "C:\Users\cano-\Downloads\schema_educacion_dual.sql" -Destination "."
   ```
   
   Luego ejecuta:
   ```bash
   npm run init-db
   ```

3. **Iniciar el servidor:**
   ```bash
   npm run dev
   ```

   El servidor estará disponible en `http://localhost:3001`

## Endpoints Disponibles

- `GET /api/health` - Estado de conexión con la BD
- `GET /api/students` - Listar estudiantes
- `GET /api/companies` - Listar empresas
- `POST /api/auth/login` - Login (placeholder)
- `POST /api/auth/register` - Registro (placeholder)

## Estructura

```
backend/
├── src/
│   ├── db/
│   │   ├── pool.js       - Configuración de conexión
│   │   └── init.js       - Script para inicializar la BD
│   └── server.js         - Servidor Express principal
├── package.json
├── .env
└── schema_educacion_dual.sql (copiar aquí)
```

## Próximas Mejoras

- [ ] Implementar rutas completas de autenticación
- [ ] CRUD para estudiantes, empresas, mentores
- [ ] Validación de datos
- [ ] Manejo de errores mejorado
- [ ] Autenticación JWT
- [ ] Tests unitarios
