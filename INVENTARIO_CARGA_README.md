# Carga de Datos de Inventario - Producción

Este documento explica cómo cargar datos reales de inventario para las bodegas en producción.

## 🎯 Objetivo

Abastecer la base de datos PostgreSQL con datos reales de inventario para control interno, comenzando con la bodega **LM**.

## 📋 Opciones para Compartir Datos

### 1. **Archivo JSON** (Recomendado)
- Formato estructurado y validable
- Ejemplo: `examples/inventario-lm-sample.json`
- Fácil de procesar automáticamente

### 2. **Archivo CSV**
- Compatible con Excel/Google Sheets
- Headers en español o inglés
- Procesamiento automático

### 3. **API Directa**
- Endpoint REST para integración
- Programático desde sistemas existentes

## 📄 Formato de Datos Esperado

### Campos Requeridos
```json
{
  "sku": "LM-ELEC-001",           // Código único del producto
  "productName": "Componente A",   // Nombre descriptivo
  "quantity": 150                  // Cantidad en stock
}
```

### Campos Opcionales
```json
{
  "supplier": "Proveedor XYZ",           // Proveedor
  "location": "LM",                      // Ubicación (auto-detectable)
  "bol": "BOL-00123",                    // Número de guía
  "invoice": "FAC-001",                  // Número de factura
  "reworkRequired": false,               // Requiere retrabajo
  "pallets": 2,                          // Número de pallets
  "lastImportId": "IMP-LM-001",          // ID de importación
  "receptionDate": "2024-11-01"          // Fecha de recepción
}
```

## 🚀 Métodos de Carga

### Método 1: Script de Línea de Comandos (Recomendado)

```bash
# Cargar desde JSON
npm run bulk:upload examples/inventario-lm-sample.json LM --clear

# Cargar desde CSV
npm run bulk:upload datos-lm.csv LM --clear

# Parámetros:
# --clear: Limpia inventario existente de la bodega antes de cargar
# [bodega]: Especifica la bodega (LM, Mapeco, etc.)
```

### Método 2: API REST

```bash
# Endpoint para carga masiva
POST /api/inventory/bulk-upload
Authorization: Bearer [token]
Content-Type: application/json

{
  "items": [
    {
      "sku": "LM-ELEC-001",
      "productName": "Componente Electrónico",
      "quantity": 150,
      "supplier": "Proveedor XYZ",
      "location": "LM"
    }
  ],
  "warehouse": "LM",
  "clearExisting": true
}
```

### Método 3: Desde Código

```javascript
import { processInvoiceFromImage } from '@/lib/integrated-processing';

// Procesar facturas individuales
const result = await processInvoiceFromImage(invoiceImageUri);
```

## 📊 Ejemplo de Archivo JSON para LM

```json
[
  {
    "sku": "LM-ELEC-001",
    "productName": "Componente Electrónico Modelo A",
    "quantity": 150,
    "supplier": "Proveedor Electrónico LM",
    "location": "LM",
    "bol": "BOL-LM-00123",
    "invoice": "FAC-LM-2024-001",
    "reworkRequired": false,
    "pallets": 2,
    "lastImportId": "IMP-LM-001",
    "receptionDate": "2024-11-01"
  },
  {
    "sku": "LM-MEC-002",
    "productName": "Pieza Mecánica Tipo B",
    "quantity": 75,
    "supplier": "Proveedor Mecánico LM",
    "location": "LM",
    "bol": "BOL-LM-00124",
    "invoice": "FAC-LM-2024-002",
    "reworkRequired": true,
    "pallets": 1,
    "lastImportId": "IMP-LM-002",
    "receptionDate": "2024-11-02"
  }
]
```

## 📊 Ejemplo de Archivo CSV

```csv
SKU,Producto,Cantidad,Proveedor,Ubicación,BOL,Factura,Retrabajo,Pallets,ID_Importación,Fecha_Recepción
LM-ELEC-001,Componente Electrónico Modelo A,150,Proveedor Electrónico LM,LM,BOL-LM-00123,FAC-LM-2024-001,No,2,IMP-LM-001,2024-11-01
LM-MEC-002,Pieza Mecánica Tipo B,75,Proveedor Mecánico LM,LM,BOL-LM-00124,FAC-LM-2024-002,Sí,1,IMP-LM-002,2024-11-02
```

## 🔧 Preparación de Datos

### Desde Excel/Google Sheets
1. Exportar a CSV con headers en la primera fila
2. Usar headers en español o inglés (se mapean automáticamente)
3. Asegurar que SKU sea único
4. Fechas en formato YYYY-MM-DD

### Validaciones Automáticas
- ✅ SKU único y requerido
- ✅ Nombre de producto requerido
- ✅ Cantidad numérica
- ✅ Ubicación auto-detectable por SKU
- ✅ Fechas válidas (si se incluyen)

## 📈 Monitoreo de Carga

### Verificación de Resultados
```bash
# Ver items en bodega LM
npx prisma studio

# O desde API
GET /api/inventory/sync
```

### Logs de Procesamiento
- ✅ Items creados/actualizados
- ✅ Errores por item
- ✅ Resumen final
- ✅ IDs generados

## 🎯 Próximos Pasos

1. **Preparar datos de LM** en formato JSON/CSV
2. **Ejecutar carga inicial**: `npm run bulk:upload datos-lm.json LM --clear`
3. **Verificar en dashboard** que los datos aparecen
4. **Repetir proceso** para otras bodegas (Mapeco, etc.)
5. **Configurar sincronización** automática si es necesario

## 🆘 Solución de Problemas

### Error: "SKU ya existe"
- Usar `--clear` para limpiar inventario existente
- O actualizar manualmente sin `--clear`

### Error: "Ubicación no detectada"
- Especificar `location` explícitamente en el JSON
- Verificar que el SKU siga el patrón esperado

### Error: "Fecha inválida"
- Usar formato `YYYY-MM-DD` o `YYYY-MM-DDTHH:mm:ssZ`
- Dejar vacío si no se conoce

## 📞 Soporte

¿Necesitas ayuda con el formato de datos o tienes preguntas sobre la carga?

- 📧 Revisa los logs de error para detalles específicos
- 🔍 Usa `npm run bulk:upload --help` para opciones
- 📊 Verifica resultados en `/api/inventory/sync`

---

## 🚀 ¡Listo para Cargar Datos Reales!

Una vez que prepares los datos de inventario de LM, ejecuta:

```bash
npm run bulk:upload inventario-lm.json LM --clear
```

¡El sistema cargará automáticamente todos los productos en la base de datos! 🎉
