# Configuración de Google Sheets para Sincronización de Inventario

Este documento explica cómo configurar la integración con Google Sheets para sincronizar datos de inventario en tiempo real.

## 📋 Requisitos Previos

- Cuenta de Google con acceso a Google Cloud Console
- Hoja de cálculo de Google Sheets con los datos de inventario
- Node.js y npm instalados

## 🚀 Configuración Paso a Paso

### 1. Crear Proyecto en Google Cloud Console

1. Ve a [Google Cloud Console](https://console.cloud.google.com/)
2. Crea un nuevo proyecto o selecciona uno existente
3. Habilita la API de Google Sheets:
   - Ve a "APIs y servicios" > "Biblioteca"
   - Busca "Google Sheets API"
   - Haz clic en "Habilitar"

### 2. Crear Service Account

1. Ve a "APIs y servicios" > "Credenciales"
2. Haz clic en "Crear credenciales" > "Cuenta de servicio"
3. Completa los detalles:
   - **Nombre**: `inventario-sync-service`
   - **ID**: `inventario-sync-service@tu-proyecto.iam.gserviceaccount.com`
   - **Descripción**: `Service account para sincronización de inventario`
4. Haz clic en "Crear y continuar"
5. Otorga el rol "Editor" (o "Visor" si solo necesitas leer)
6. Haz clic en "Listo"

### 3. Generar Clave JSON

1. En la lista de cuentas de servicio, haz clic en la cuenta que acabas de crear
2. Ve a la pestaña "Claves"
3. Haz clic en "Agregar clave" > "Crear nueva clave"
4. Selecciona "JSON" y haz clic en "Crear"
5. El archivo JSON se descargará automáticamente

### 4. Compartir la Hoja de Cálculo

1. Abre tu hoja de cálculo de Google Sheets
2. Copia el ID de la hoja de la URL: `https://docs.google.com/spreadsheets/d/[SPREADSHEET_ID]/edit`
3. Haz clic en "Compartir"
4. Agrega el email de la Service Account como editor
5. Asegúrate de que tenga permisos de edición

### 5. Configurar Variables de Entorno

Actualiza tu archivo `.env` con las credenciales:

```env
# Google Sheets Integration
GOOGLE_SERVICE_ACCOUNT_KEY="{
  \"type\": \"service_account\",
  \"project_id\": \"tu-proyecto-id\",
  \"private_key_id\": \"...\",
  \"private_key\": \"-----\BEGIN PRIVATE KEY-----\n...\n-----\END PRIVATE KEY-----\n\",
  \"client_email\": \"inventario-sync-service@tu-proyecto.iam.gserviceaccount.com\",
  \"client_id\": \"...\",
  \"auth_uri\": \"https://accounts.google.com/o/oauth2/auth\",
  \"token_uri\": \"https://oauth2.googleapis.com/token\",
  \"auth_provider_x509_cert_url\": \"https://www.googleapis.com/oauth2/v1/certs\",
  \"client_x509_cert_url\": \"https://www.googleapis.com/robot/v1/metadata/x509/inventario-sync-service%40tu-proyecto.iam.gserviceaccount.com\"
}"

GOOGLE_SHEETS_SPREADSHEET_ID="1ABC...XYZ"

# Rango opcional (por defecto lee toda la hoja "Inventario")
GOOGLE_SHEETS_RANGE="Inventario!A:Z"

# Intervalo de sincronización automática en minutos
GOOGLE_SHEETS_SYNC_INTERVAL=30
```

## 📊 Formato de la Hoja de Cálculo

### Estructura para Bodegas (Formato Especial)

La aplicación está configurada para trabajar con el **formato específico de Globos Trucking** que incluye:

#### Columnas del Sistema
- **Columna A**: Mes (Enero, Febrero, Marzo, etc.)
- **Columna B**: Fecha Inicio del mes
- **Columna C**: Fecha Fin del mes
- **Columna D**: Año
- **Columna E**: Sede (siempre "Globos Trucking - Uruapan")
- **Columna F**: Estatus ("Activo" o "Inactivo")

#### Columnas de Productos (desde Columna G)
Cada columna representa un **SKU específico** del producto:
- `CHSTD-14-EMT`, `CHSTD-16-EMT`, etc. (Cintas de empaque)
- `6408 - Tosca - B1`, `6411 - Polymer - B1`, etc. (Productos de Bodega 1)
- `6408 - Tosca - MAPECO`, `6411 - Polymer - MAPECO`, etc. (Productos de Mapeco)
- `Sev Rend 1,750 mts Verde Claro`, etc. (Servilletas y films)

#### Detección Automática de Ubicación
El sistema detecta automáticamente la ubicación basado en el **SKU**:

**Bodegas Específicas:**
- **Bodega 1**: SKUs que contienen "- B1" o "-B1"
- **Mapeco**: SKUs que contienen "- MAPECO" o "-Mapeco"
- **LM**: SKUs que contienen "- LM" o " LM"
- **Perú**: SKUs que contienen "- PERU" o " PERU"
- **Colombia**: SKUs que contienen "- COLOMBIA" o " COLOMBIA"
- **Cd. Guzmán**: SKUs que contienen "- GUZMAN", " GUZMAN" o " CD. GUZMAN"
- **Querétaro**: SKUs que contienen "- QUERETARO" o " QUERETARO"

**Productos por Categoría (Ubicación Uruapan):**
- **Cintas de empaque**: SKUs que empiezan con "CHSTD" o "CHEU"
- **Servilletas y films**: SKUs que contienen "SEV", "BIONET", "988", "FILM"
- **Otros productos**: Ubicación por defecto "Uruapan"

### Ejemplo Real del Formato

```
Mes     | Fecha 1    | Fecha 2    | Año  | Sede                  | Estatus  | CHSTD-14-EMT | 6408 - Tosca - B1 | 6408 - Tosca - MAPECO
--------|------------|------------|------|-----------------------|----------|--------------|-------------------|----------------------
Enero   | 2025-01-01 | 2025-01-31 | 2025 | Globos Trucking - Uruapan | Activo | 11           | 26406             | 26406
Febrero | 2025-02-01 | 2025-02-28 | 2025 | Globos Trucking - Uruapan | Activo | 1064         | 37436             | 42240
```

### Formato Genérico Alternativo

Si necesitas usar un formato más tradicional, también se soporta:

| Header | Descripción | Ejemplo |
|--------|-------------|---------|
| `SKU` o `Código` | Código único del producto | `CHSTD-14-EMT` |
| `Producto` o `Nombre` | Nombre del producto | `Cinta de Embalaje 14mm` |
| `Cantidad` o `Stock` | Cantidad en inventario | `150` |
| `Proveedor` | Nombre del proveedor | `Proveedor XYZ` |
| `Ubicación` o `Bodega` | Ubicación del producto | `Bodega 1` |
| `BOL` o `Guía` | Número de guía | `BOL-00123` |
| `Factura` | Número de factura | `FAC-2024-001` |
| `Retrabajo` | ¿Requiere retrabajo? (Sí/No) | `No` |
| `Última_Salida` | Fecha de última salida | `2024-01-15` |
| `ID_Importación` | ID de importación | `IMP-001` |

## 🔧 Uso de la Sincronización

### Sincronización Manual desde la Interfaz

1. Ve a la página de Inventario
2. En el panel lateral encontrarás "Sincronización Google Sheets"
3. Haz clic en "Sincronizar Ahora"
4. Verás el resultado con items creados/actualizados

### Sincronización por Línea de Comandos

```bash
# Sincronización manual
npm run sync:google-sheets

# O directamente
npx tsx scripts/sync-google-sheets.js
```

### Sincronización Automática

Para configurar sincronización automática, puedes:

1. **Usar cron en Linux/Mac**:
   ```bash
   # Sincronizar cada 30 minutos
   */30 * * * * cd /ruta/a/tu/proyecto && npm run sync:google-sheets
   ```

2. **Usar Task Scheduler en Windows**:
   - Crea una tarea programada que ejecute `npm run sync:google-sheets`

3. **Usar PM2 con cron**:
   ```bash
   npm install -g pm2
   pm2 start scripts/sync-google-sheets.js --name "inventory-sync" --cron "*/30 * * * *"
   ```

## 🔍 Verificación

### Verificar Estado
- En la interfaz de inventario verás el estado de configuración
- Items sincronizados tendrán IDs que empiezan con `GS-`

### Logs
Los logs de sincronización se muestran en:
- Consola del navegador (sincronización manual desde UI)
- Terminal (sincronización por comandos)
- Logs del servidor

## 🛠️ Solución de Problemas

### Error: "GOOGLE_SHEETS_SPREADSHEET_ID no está configurado"
- Verifica que la variable de entorno esté configurada correctamente
- Asegúrate de que el ID de la hoja sea correcto

### Error: "Service account does not have access"
- Verifica que la Service Account tenga acceso de edición a la hoja
- Revisa que el email de la Service Account esté bien escrito

### Error: "Invalid range"
- Verifica que el rango especificado en `GOOGLE_SHEETS_RANGE` sea válido
- Por defecto usa `Inventario!A:Z`

### Headers no reconocidos
- Los headers deben estar en la primera fila
- Verifica que los nombres de headers coincidan con los soportados
- Los headers son case-insensitive y soportan variaciones en español

## 📈 Monitoreo

### Métricas Disponibles
- Total de items en inventario
- Número de items sincronizados desde Google Sheets
- Timestamp de última sincronización
- Resultados de sincronización (creados/actualizados/errores)

### Dashboard
El componente `GoogleSheetsSync` muestra:
- Estado de configuración
- Estadísticas de sincronización
- Botón para sincronización manual
- Instrucciones de configuración

## 🔒 Seguridad

- Las credenciales de Service Account están en variables de entorno
- Nunca commits el archivo `.env` al repositorio
- La Service Account solo tiene acceso a la hoja específica
- Los permisos se limitan a lectura/escritura según sea necesario

## 🔄 Integración con Sistema de Gestión

### Modificación Automática de Inventario

El sistema está integrado con las instrucciones de **importación** y **exportación** para modificar automáticamente el inventario:

#### 📦 Importaciones
Cuando una tarea de importación se marca como **"Liberado"**:
- ✅ **Incrementa automáticamente** la cantidad en inventario
- ✅ **Asigna ubicación** según la bodega designada
- ✅ **Registra fecha de recepción**
- ✅ **Actualiza último ID de importación**

```javascript
// Ejemplo: Importación liberada
// SKU: "CHSTD-14-EMT", Cantidad: 100, Bodega: "Uruapan"
// Resultado: Inventario +100 unidades en Uruapan
```

#### 📤 Exportaciones
Cuando una tarea de exportación se marca como **"Liberado"**:
- ✅ **Reduce automáticamente** la cantidad en inventario
- ✅ **Verifica stock disponible** antes de liberar
- ✅ **Registra fecha de envío**
- ✅ **Previene inventario negativo**

```javascript
// Ejemplo: Exportación liberada
// SKU: "6408 - Tosca - B1", Cantidad: 50
// Resultado: Inventario -50 unidades de Bodega 1
```

#### 🚨 Validaciones de Seguridad
- **Control de stock**: No permite exportaciones con inventario insuficiente
- **Auditoría completa**: Registra todas las modificaciones con timestamps
- **Rollback automático**: En caso de error, revierte cambios

### Flujo de Trabajo Integrado

```
1. Crear tarea de importación/exportación
   ↓
2. Procesar documentos y asignar recursos
   ↓
3. Marcar como "Liberado" cuando esté listo
   ↓
4. 🔄 Sistema actualiza inventario automáticamente
   ↓
5. Inventario refleja cambios en tiempo real
```

### Beneficios de la Integración

- **❌ Sin errores manuales**: No hay que recordar actualizar inventario
- **⚡ Tiempo real**: Cambios inmediatos en todas las vistas
- **🔍 Trazabilidad**: Historial completo de movimientos
- **🛡️ Consistencia**: Inventario siempre sincronizado con operaciones
- **📊 Reportes automáticos**: Métricas precisas de entradas/salidas

## 📊 Dashboard de Bodegas

El sistema incluye métricas específicas por bodega:

### Estadísticas por Ubicación
- **Total items** por bodega
- **Valor del inventario** por ubicación
- **Movimientos recientes** por bodega
- **Alertas de stock bajo** por ubicación

### Filtros y Vistas
- **Vista por bodega**: Filtrar inventario por ubicación específica
- **Usuarios asignados**: Cada bodega tiene supervisores dedicados
- **Reportes específicos**: Métricas personalizadas por bodega

## 🤖 Integración Genkit + PostgreSQL

### Procesamiento Automático de Documentos

El sistema integra **Genkit (Google AI)** con **PostgreSQL** para procesar automáticamente facturas, BOLs y materiales:

#### 📄 Flujo de Procesamiento de Facturas

```
1. 📸 Subir imagen de factura
   ↓
2. 🤖 Genkit procesa con IA
   ├── Extrae: Proveedor, ID, Productos, Cantidades
   ↓
3. 📋 Crea tarea de importación automáticamente
   ├── Asigna bodega por SKU
   ├── Estado inicial: "En_Bodega"
   ↓
4. ✅ Liberar tarea = Actualizar inventario
   ├── Incrementa stock automáticamente
   ├── Registra fecha de recepción
   └── Actualiza ID de importación
```

#### 🚀 API de Procesamiento Integrado

```javascript
// Procesar factura individual
POST /api/documents/process
{
  "action": "process_invoice",
  "invoiceImageUri": "data:image/jpeg;base64,...",
  "authorization": "Bearer token"
}

// Procesar lote de facturas
POST /api/documents/process
{
  "action": "process_batch",
  "invoiceImages": ["uri1", "uri2", "uri3"],
  "authorization": "Bearer token"
}

// Liberar tarea y actualizar inventario
POST /api/documents/process
{
  "action": "release_task",
  "taskId": "import-task-id",
  "authorization": "Bearer token"
}
```

#### 📊 Funciones de Procesamiento

```typescript
// Procesar factura desde imagen
processInvoiceFromImage(invoiceUri) → {success, invoiceData, importTaskId}

// Procesar lote de facturas
processInvoicesBatch([uris]) → {success, results, summary}

// Liberar tarea de importación
releaseImportTask(taskId) → {success, inventoryUpdated}
```

### Modificación Automática de Inventario

#### 📦 Importaciones Automáticas
- ✅ **Creación automática** de tareas de importación desde facturas
- ✅ **Asignación inteligente** de bodegas por SKU
- ✅ **Incremento automático** de inventario al liberar tareas
- ✅ **Trazabilidad completa** con IDs de importación

#### 📤 Exportaciones Automáticas
- ✅ **Reducción automática** de inventario al liberar exportaciones
- ✅ **Validación de stock** antes de procesar
- ✅ **Prevención de inventario negativo**
- ✅ **Registro de fechas** de envío

### Beneficios de la Integración

- **⚡ Automatización Total**: Desde imagen hasta inventario actualizado
- **🧠 IA Avanzada**: Procesamiento inteligente de documentos
- **🏭 Multi-bodega**: Asignación automática por tipo de producto
- **🔄 Tiempo Real**: Actualizaciones inmediatas en base de datos
- **📈 Escalabilidad**: Procesamiento masivo de documentos
- **🛡️ Consistencia**: Inventario siempre sincronizado
- **📊 Métricas**: Seguimiento completo de procesamiento

## 📞 Soporte

Si encuentras problemas:
1. Revisa los logs de error
2. Verifica la configuración de variables de entorno
3. Confirma que la Service Account tenga los permisos correctos
4. Valida el formato de la hoja de cálculo
5. Revisa la integración con tareas de importación/exportación
6. Verifica que Genkit esté configurado correctamente
