# 📦 Importación de Inventario desde CSV

## 🎯 Descripción

Este sistema permite importar inventario desde archivos CSV de manera rápida y eficiente. El script procesa el archivo, valida los datos y los carga automáticamente a la base de datos.

---

## 📋 Formato del CSV

### **Columnas Requeridas**:
- `sku` - Código único del producto (obligatorio)
- `productName` - Nombre del producto (obligatorio)
- `quantity` - Cantidad en stock (obligatorio)

### **Columnas Opcionales**:
- `supplier` - Proveedor
- `location` - Bodega (si no se especifica, usa la bodega por defecto)
- `bol` - Bill of Lading
- `invoice` - Número de factura
- `pallets` - Número de tarimas

### **Ejemplo de Header**:
```csv
sku,productName,quantity,supplier,location,bol,invoice,pallets
```

---

## 🏢 Bodegas Disponibles

Al especificar la columna `location`, usa uno de estos códigos:

| Bodega | Código Location | País |
|--------|----------------|------|
| LM | `LM` | 🇺🇸 USA |
| Bodega 1 | `Bodega 1` | 🇲🇽 México |
| Mapeco | `Mapeco` | 🇲🇽 México |
| Cd. Guzmán | `Cd. Guzmán` | 🇲🇽 México |
| Querétaro | `Querétaro` | 🇲🇽 México |
| Colombia | `Colombia` | 🇨🇴 Colombia |
| Perú | `Perú` | 🇵🇪 Perú |

---

## 📝 Ejemplo de CSV

### **inventario-template.csv** (archivo de ejemplo):
```csv
sku,productName,quantity,supplier,location,bol,invoice,pallets
LM-RPC-6408-AZUL,RPC 6408 Azul,150,Proveedor Internacional,LM,BOL-2025-001,FAC-001,3
LM-FILM-18X1500,Film Stretch 18x1500,50,Distribuidora Films,LM,BOL-2025-002,FAC-002,2
LM-CHAROLA-60X40,Charola 60x40,200,Distribuidora Central,LM,BOL-2025-003,FAC-003,5
URU-MALLA-001,Malla Raschel 80%,100,Proveedor Local,Bodega 1,BOL-2025-004,FAC-004,2
QRO-RPC-6416,RPC 6416 Verde,75,Proveedor Nacional,Querétaro,BOL-2025-005,FAC-005,1
```

---

## 🚀 Cómo Usar

### **Paso 1: Preparar tu CSV**

Opción A - Usar el template:
```bash
# Copiar el template
cp inventario-template.csv mi-inventario.csv

# Editar con tus datos reales
notepad mi-inventario.csv  # Windows
nano mi-inventario.csv     # Linux/Mac
```

Opción B - Crear desde cero:
```bash
# Crear nuevo archivo con este contenido:
sku,productName,quantity,supplier,location,bol,invoice,pallets
TU-SKU-001,Tu Producto,100,Tu Proveedor,LM,BOL-001,FAC-001,2
```

### **Paso 2: Importar el CSV**

#### **Sintaxis Básica**:
```bash
node scripts/import-inventory-csv.js <archivo.csv> [bodega-por-defecto]
```

#### **Ejemplos**:

**Importar sin especificar bodega** (usa `location` del CSV o LM por defecto):
```bash
node scripts/import-inventory-csv.js mi-inventario.csv
```

**Importar todo a bodega LM**:
```bash
node scripts/import-inventory-csv.js mi-inventario.csv LM
```

**Importar todo a Bodega 1**:
```bash
node scripts/import-inventory-csv.js mi-inventario.csv "Bodega 1"
```

**Importar todo a Querétaro**:
```bash
node scripts/import-inventory-csv.js mi-inventario.csv Querétaro
```

---

## 📊 Proceso de Importación

### **El script realiza las siguientes acciones**:

1. ✅ **Lee el archivo CSV**
2. ✅ **Valida campos requeridos** (sku, productName)
3. ✅ **Verifica si el SKU ya existe**:
   - Si existe: **ACTUALIZA** el registro
   - Si no existe: **CREA** nuevo registro
4. ✅ **Asigna bodega**:
   - Usa `location` del CSV si existe
   - Usa bodega especificada en comando si no hay location
   - Usa "LM" por defecto si no hay nada
5. ✅ **Muestra progreso en tiempo real**
6. ✅ **Genera reporte final**

---

## 📈 Ejemplo de Salida

```
📁 Importando inventario desde CSV...

📄 Archivo: mi-inventario.csv
📊 Items encontrados: 5

📋 Formato esperado del CSV:
   sku, productName, quantity, supplier, location, bol, invoice, pallets

🔄 Procesando items...

   ✅ Creado: LM-RPC-6408-AZUL - RPC 6408 Azul
   ✅ Creado: LM-FILM-18X1500 - Film Stretch 18x1500
   ✅ Creado: LM-CHAROLA-60X40 - Charola 60x40
   ✅ Creado: URU-MALLA-001 - Malla Raschel 80%
   ✅ Creado: QRO-RPC-6416 - RPC 6416 Verde

============================================================
📊 RESUMEN DE IMPORTACIÓN
============================================================
✅ Items creados:      5
🔄 Items actualizados: 0
❌ Errores:            0
📦 Total procesados:   5
============================================================

✅ Importación completada!

🎉 Proceso completado exitosamente!
```

---

## ⚙️ Características Avanzadas

### **Actualización de Inventario Existente**

Si importas un CSV con SKUs que ya existen, el script los **actualizará**:

```csv
sku,productName,quantity,supplier,location
LM-RPC-6408-AZUL,RPC 6408 Azul ACTUALIZADO,200,Nuevo Proveedor,LM
```

Resultado:
```
✅ Actualizado: LM-RPC-6408-AZUL - RPC 6408 Azul ACTUALIZADO
```

### **Campos Opcionales**

Puedes omitir columnas opcionales:

**Mínimo viable**:
```csv
sku,productName,quantity
PROD-001,Mi Producto,100
```

**Con algunas opciones**:
```csv
sku,productName,quantity,location,supplier
PROD-001,Mi Producto,100,LM,Mi Proveedor
```

---

## ❌ Manejo de Errores

### **Errores Comunes y Soluciones**:

#### **1. Archivo no encontrado**
```
❌ Error: Archivo no encontrado: inventario.csv
```
**Solución**: Verifica que el archivo exista en la ruta especificada.

#### **2. SKU o productName faltante**
```
❌ Error: SKU o productName faltante
```
**Solución**: Asegúrate que todas las filas tengan sku y productName.

#### **3. Formato inválido**
```
❌ Error: Cannot read property 'sku' of undefined
```
**Solución**: Verifica que la primera línea sea el header con nombres de columnas.

---

## 🔍 Verificar Resultados

Después de importar, puedes verificar:

### **Opción 1: Script de verificación**
```bash
node scripts/check-inventory.js
```

### **Opción 2: Interfaz web**
```
1. Login en http://localhost:9002
2. Ir a /inventory
3. Ver todos los items importados
```

### **Opción 3: Consola de Prisma**
```bash
npx prisma studio
```

---

## 💡 Tips y Mejores Prácticas

### **Nomenclatura de SKUs**:
- ✅ Usar prefijos por bodega: `LM-`, `URU-`, `QRO-`
- ✅ Incluir categoría: `LM-RPC-`, `LM-FILM-`
- ✅ Ser consistente
- ❌ Evitar espacios

### **Preparación de Datos**:
1. Limpia tu CSV antes de importar
2. Verifica que no haya comas extra en los datos
3. Si un campo tiene comas, enciérralo en comillas:
   ```csv
   SKU-001,"Producto con, coma",100
   ```

### **Importación por Lotes**:
- Para grandes cantidades, importa en lotes de 500-1000 items
- Verifica cada lote antes de continuar

### **Respaldo**:
```bash
# Antes de importar, haz respaldo
node scripts/check-inventory.js > inventario-antes.txt
```

---

## 🎯 Casos de Uso

### **Caso 1: Primera Carga de Inventario**
```bash
# Tienes inventario.csv con 200 productos para LM
node scripts/import-inventory-csv.js inventario.csv LM

# Resultado: 200 items creados
```

### **Caso 2: Actualización Masiva de Cantidades**
```bash
# Tienes inventario-actualizado.csv con mismos SKUs, nuevas cantidades
node scripts/import-inventory-csv.js inventario-actualizado.csv

# Resultado: 200 items actualizados
```

### **Caso 3: Múltiples Bodegas**
```bash
# CSV tiene columna 'location' con diferentes bodegas
node scripts/import-inventory-csv.js inventario-multi-bodega.csv

# Resultado: Items distribuidos en varias bodegas
```

---

## 🆘 Ayuda

### **Mostrar ayuda**:
```bash
node scripts/import-inventory-csv.js
```

### **Formato esperado**:
```
📖 Uso:
   node scripts/import-inventory-csv.js <ruta-archivo.csv> [bodega]

📝 Ejemplos:
   node scripts/import-inventory-csv.js inventario.csv
   node scripts/import-inventory-csv.js inventario.csv LM
   node scripts/import-inventory-csv.js mi-inventario.csv "Bodega 1"

📋 Formato CSV esperado:
   sku,productName,quantity,supplier,location,bol,invoice,pallets
```

---

## 📚 Archivos Relacionados

- `inventario-template.csv` - Template de ejemplo
- `scripts/import-inventory-csv.js` - Script de importación
- `scripts/check-inventory.js` - Verificar inventario actual
- `scripts/clear-lm-inventory.js` - Limpiar inventario de LM
- `scripts/clear-all-inventory.js` - Limpiar todo el inventario

---

## ✅ Checklist Pre-Importación

- [ ] CSV tiene header con nombres de columnas
- [ ] Columnas `sku`, `productName`, `quantity` están presentes
- [ ] No hay filas vacías al final
- [ ] SKUs son únicos
- [ ] Cantidades son números válidos
- [ ] Nombres de bodegas son correctos (ver tabla arriba)
- [ ] He probado con un CSV pequeño primero (5-10 items)

---

## 🎉 ¡Listo para Importar!

Una vez que tu CSV esté preparado:

```bash
node scripts/import-inventory-csv.js tu-inventario.csv
```

Y tu inventario estará cargado en segundos! 🚀

---

**Sistema**: GlobosCE v2.0.0  
**Módulo**: Importación CSV de Inventario  
**Fecha**: 14 de Enero, 2025
