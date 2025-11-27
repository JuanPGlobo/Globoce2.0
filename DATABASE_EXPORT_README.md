# 📤 Exportación e Importación de Base de Datos Prisma

Este documento explica cómo exportar datos de tu base de datos Prisma a archivos JSON y cómo importarlos en otras bases de datos.

## 🚀 Scripts Disponibles

### 1. Exportación Completa (`scripts/export-database.js`)
Exporta **todas las tablas** con todas las relaciones incluidas.

```bash
node scripts/export-database.js
```

### 2. Exportación Simplificada (`scripts/export-database-simple.js`)
Exporta solo las **tablas principales** con datos esenciales.

```bash
node scripts/export-database-simple.js
```

### 3. Importación de Datos (`scripts/import-database.js`)
Importa datos desde archivos JSON a la base de datos (creado automáticamente por el script de exportación).

```bash
node scripts/import-database.js
```

## 📁 Estructura de Archivos Exportados

### Exportación Completa
```
database-export/
├── User.json
├── Account.json
├── Session.json
├── VerificationToken.json
├── CustomsAgent.json
├── Warehouse.json
├── Carrier.json
├── ImportTask.json
├── ExportTask.json
├── TaskItem.json
├── Incident.json
├── InventoryItem.json
├── Product.json
├── Transaction.json
├── Document.json
└── export-summary.json
```

### Exportación Simplificada
```
database-export-simple/
├── usuarios.json
├── agentesaduanales.json
├── bodegas.json
├── transportistas.json
├── productos.json
├── tareasimportacion.json
├── tareassexportacion.json
├── inventario.json
├── transacciones.json
└── documentos.json
```

## 🔧 Uso Paso a Paso

### Paso 1: Exportar Datos

**Opción A: Exportación Completa (Recomendada)**
```bash
# Exporta todas las tablas con relaciones
node scripts/export-database.js
```

**Opción B: Exportación Simplificada**
```bash
# Exporta solo tablas principales
node scripts/export-database-simple.js
```

### Paso 2: Verificar Archivos Exportados

Los archivos JSON se crearán en las carpetas correspondientes:
- `database-export/` (exportación completa)
- `database-export-simple/` (exportación simplificada)

### Paso 3: Importar en Otra Base de Datos

1. **Configurar la nueva base de datos:**
   ```bash
   # Asegúrate de tener DATABASE_URL configurada en .env
   # Ejecuta las migraciones de Prisma
   npx prisma migrate deploy
   ```

2. **Importar los datos:**
   ```bash
   # Si usaste la exportación completa
   node scripts/import-database.js

   # Si usaste la exportación simplificada, necesitarás crear un script de importación personalizado
   ```

## 📊 Contenido de las Exportaciones

### Exportación Completa
Incluye todas las tablas del esquema Prisma con:
- ✅ Todas las relaciones incluidas
- ✅ Datos completos de autenticación (users, accounts, sessions)
- ✅ Historial completo de tareas e incidentes
- ✅ Todos los documentos y archivos
- ✅ Archivo de resumen con estadísticas

### Exportación Simplificada
Incluye solo las tablas principales:
- 👥 **Usuarios**: Usuarios del sistema
- 🏢 **Agentes Aduanales**: Agentes aduanales registrados
- 📦 **Bodegas**: Almacenes y centros de distribución
- 🚛 **Transportistas**: Empresas de transporte
- 📋 **Productos**: Catálogo de productos
- 📥 **Tareas de Importación**: Operaciones de importación activas/completadas
- 📤 **Tareas de Exportación**: Operaciones de exportación activas/completadas
- 📊 **Inventario**: Stock actual de productos
- 💰 **Transacciones**: Historial de transacciones
- 📄 **Documentos**: Archivos y documentos adjuntos

## 🔄 Estrategias de Importación

### Upsert (Recomendado)
El script de importación usa `upsert` para:
- ✅ **Crear** registros que no existen
- ✅ **Actualizar** registros existentes
- ✅ **Evitar duplicados** usando campos únicos

### Campos Únicos por Tabla
- **User**: `id`
- **InventoryItem**: `sku`
- **Product**: `sku`
- **Document**: `simulatedUrl`
- **Otras tablas**: `id`

## ⚠️ Consideraciones Importantes

### 1. Dependencias de Datos
Las tablas se importan en orden de dependencias:
1. Usuarios y autenticación
2. Catálogos (agentes, bodegas, transportistas)
3. Productos
4. Tareas (import/export)
5. Items de tareas e incidentes
6. Inventario y transacciones
7. Documentos

### 2. Relaciones
- Las relaciones se limpian durante la importación para evitar conflictos
- Los campos de relación se restauran automáticamente por Prisma

### 3. Datos Sensibles
- **Contraseñas**: Se exportan hasheadas, pero considera regenerarlas
- **Tokens de sesión**: Se exportan pero pueden expirar

## 🛠️ Solución de Problemas

### Error de Conexión
```bash
# Verifica tu DATABASE_URL en .env
echo $DATABASE_URL

# Prueba la conexión
npx prisma db push --preview-feature
```

### Archivos No Encontrados
```bash
# Asegúrate de ejecutar el export primero
node scripts/export-database.js

# Verifica que los archivos existan
ls -la database-export/
```

### Errores de Importación
```bash
# Revisa los logs de error
# Posibles causas:
# - Violación de constraints únicos
# - Datos de relación faltantes
# - Tipos de datos incompatibles
```

## 📈 Casos de Uso

### 1. **Migración de Base de Datos**
```bash
# En la base de datos origen
node scripts/export-database.js

# En la nueva base de datos
node scripts/import-database.js
```

### 2. **Backup de Datos**
```bash
# Backup semanal automático
node scripts/export-database-simple.js
```

### 3. **Poblar Base de Datos de Desarrollo**
```bash
# Importar datos de producción a desarrollo
node scripts/import-database.js
```

### 4. **Datos de Prueba**
```bash
# Exportar datos actuales para testing
node scripts/export-database-simple.js
```

## 🔐 Seguridad

- **Nunca exportes** datos sensibles a repositorios públicos
- **Hashea contraseñas** antes de importar en entornos de producción
- **Revisa permisos** de archivos exportados
- **Considera encriptación** para datos sensibles

## 📞 Soporte

Si encuentras problemas:

1. Verifica los logs de error en la consola
2. Revisa la configuración de Prisma (`prisma/schema.prisma`)
3. Confirma que la base de datos esté accesible
4. Verifica que los archivos JSON sean válidos

---

**¡Estos scripts te permiten migrar, respaldar y poblar tus bases de datos Prisma de manera eficiente!** 🎉
