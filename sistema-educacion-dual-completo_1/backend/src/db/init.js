const fs = require('fs');
const path = require('path');
const { Pool } = require('pg');
require('dotenv').config();

async function initDatabase() {
  let pool = null;
  let targetDbPool = null;
  
  try {
    console.log('🔄 Inicializando base de datos...');

    // Leer el script SQL
    const sqlPath = path.join(__dirname, '../../schema_educacion_dual.sql');
    
    if (!fs.existsSync(sqlPath)) {
      console.error('❌ Error: No se encontró el archivo schema_educacion_dual.sql');
      console.log('Asegúrate de copiarlo al directorio backend/');
      process.exit(1);
    }

    const sqlScript = fs.readFileSync(sqlPath, 'utf-8');

    // Crear pool con contraseña del archivo .env
    pool = new Pool({
      user: process.env.DB_USER || 'postgres',
      password: process.env.DB_PASSWORD || 'postgres',
      host: process.env.DB_HOST || 'localhost',
      port: process.env.DB_PORT || 5432,
      database: 'postgres', // conectar a la BD por defecto primero
    });

    const client = await pool.connect();

    try {
      // Primero, intentamos verificar si la BD existe
      await client.query(`
        SELECT 1 FROM pg_database WHERE datname = 'educacion_dual_edomex'
      `);
      console.log('✓ Base de datos ya existe');
    } catch (err) {
      // DB no existe, intentamos crearla desde el script
      // El script completo incluye CREATE DATABASE, así que lo ejecutamos
    }

    
    // Ejecutar el script completo
    // Nota: pg no soporta \c (cambio de BD) directamente en querystring
    // Por eso usamos una estrategia: separamos la parte de creación de BD
    // y la ejecutamos primero
    
    const createDbMatch = sqlScript.match(/CREATE DATABASE\s+(\w+)([\s\S]*?);/i);
    if (createDbMatch) {
      const dbName = createDbMatch[1];
      console.log(`📦 Creando base de datos: ${dbName}`);

      const connClient = await pool.connect();
      try {
        // Verificar si la BD existe
        const result = await connClient.query(
          "SELECT 1 FROM pg_database WHERE datname = $1",
          [dbName]
        );

        if (result.rows.length === 0) {
          // Intentar creación con opciones compatibles; en Windows la collation puede no existir
          const safeCreate = `CREATE DATABASE ${dbName} WITH ENCODING = 'UTF8' TEMPLATE = template0`;
          try {
            await connClient.query(safeCreate);
            console.log(`✓ Base de datos ${dbName} creada (safeCreate)`);
          } catch (createErr) {
            console.warn('⚠️  Error creando BD con opciones seguras, intentando creación simple:', createErr.message.substring(0,200));
            try {
              await connClient.query(`CREATE DATABASE ${dbName}`);
              console.log(`✓ Base de datos ${dbName} creada (simple)`);
            } catch (simpleErr) {
              console.error('❌ No fue posible crear la base de datos:', simpleErr.message);
              throw simpleErr;
            }
          }
        } else {
          console.log(`✓ Base de datos ${dbName} ya existe`);
        }
      } finally {
        connClient.release();
      }
    }

    await pool.end();
    pool = null;

    // Ahora nos conectamos a la BD específica y ejecutamos el resto del script
    targetDbPool = new Pool({
      user: process.env.DB_USER || 'postgres',
      password: process.env.DB_PASSWORD || 'postgres',
      host: process.env.DB_HOST || 'localhost',
      port: process.env.DB_PORT || 5432,
      database: 'educacion_dual_edomex',
    });

    const client2 = await targetDbPool.connect();
    try {
      // Separar el script eliminando los comandos \c y CREATE DATABASE
      let modifiedScript = sqlScript
        .replace(/\\c\s+\w+\s*;?\n/g, '') // Eliminar \c (cambio de BD)
        .replace(/CREATE DATABASE[\s\S]*?;/i, ''); // Eliminar CREATE DATABASE

      // Ejecutar el script línea por línea, ignorando comentarios y líneas vacías
      const statements = modifiedScript
        .split(';')
        .map(stmt => stmt.trim())
        .filter(stmt => stmt && !stmt.startsWith('--'));

      console.log(`📊 Ejecutando ${statements.length} sentencias SQL...`);

      let successCount = 0;
      let errorCount = 0;

      for (let i = 0; i < statements.length; i++) {
        const stmt = statements[i];
        try {
          await client2.query(stmt);
          successCount++;
          if ((i + 1) % 10 === 0) {
            console.log(`  ✓ ${i + 1}/${statements.length} sentencias ejecutadas`);
          }
        } catch (err) {
          // Algunos errores son normales (ej: "ya existe"), continuamos
          const msgLower = err.message.toLowerCase();
          if (!msgLower.includes('already exists') && 
              !msgLower.includes('ya existe') &&
              !msgLower.includes('duplicate') &&
              !msgLower.includes('duplicado')) {
            console.warn(`⚠️  Error en sentencia ${i + 1}:`, err.message.substring(0, 100));
            errorCount++;
          }
        }
      }

      console.log(`✅ Base de datos inicializada exitosamente`);
      console.log(`   Sentencias ejecutadas: ${successCount}, Errores ignorados: ${errorCount}`);
    } finally {
      client2.release();
      await targetDbPool.end();
    }

    process.exit(0);
  } catch (err) {
    console.error('❌ Error al inicializar la base de datos:');
    console.error(err && err.stack ? err.stack : err);
    if (pool) await pool.end().catch(() => {});
    if (targetDbPool) await targetDbPool.end().catch(() => {});
    process.exit(1);
  }
}

initDatabase();
