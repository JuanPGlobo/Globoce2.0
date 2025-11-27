# 📦 Carga Masiva de Importaciones

Este documento explica cómo cargar importaciones realizadas del 1ro de noviembre al día de hoy usando la interfaz web de administración.

## 🚀 Métodos de Carga

### 1. Interfaz Web (Recomendado)
1. Ve a **Administración** en el menú lateral
2. Selecciona la pestaña **"Carga Masiva de Importaciones"**
3. Haz clic en **"Seleccionar archivo"** y elige tu archivo CSV
4. Haz clic en **"Cargar Importaciones"**
5. Espera a que se complete el proceso y revisa los resultados

### 2. Línea de Comandos (Avanzado)
```bash
node scripts/bulk-upload-imports.js importaciones-noviembre.csv --clear
```

## 📋 Formato del Archivo CSV

El archivo CSV debe tener las siguientes columnas en el orden exacto:

### Columnas Obligatorias
- `id` - ID único de la importación (ej: IMP-001)
- `material` - Tipo de material (RPC, FILM, MALLA, CHAROLA, OTRO)
- `status` - Estado actual (ver secciones de estados válidos)

### Columnas Opcionales
- `estimatedArrival` - Fecha estimada de llegada (YYYY-MM-DD)
- `pedimento` - Número de pedimento
- `cartaPorte` - Carta porte del transportista
- `numeroEconomico` - Número económico del vehículo
- `vehicleType` - Tipo de vehículo (caja_chica, caja_grande)
- `reworkRequired` - ¿Requiere retrabajo? (true/false)
- `reworkCompleted` - ¿Retrabajo completado? (true/false)
- `originalPallets` - Tarimas originales
- `reworkedPallets` - Tarimas después del retrabajo
- `invoiceValue` - Valor de la factura
- `customsDuty` - Arancel aduanero
- `freightCost` - Costo de flete
- `insuranceCost` - Costo de seguro
- `handlingCost` - Costo de manipulación
- `reworkCost` - Costo adicional por retrabajo
- `totalCost` - Costo total
- `currency` - Moneda (MXN, USD, EUR)
- `assignedAgentId` - ID del agente asignado
- `assignedWarehouseId` - ID de la bodega asignada
- `assignedCarrierId` - ID del transportista asignado
- `assignedCustomsAgentId` - ID del agente aduanal asignado

## 📊 Estados Válidos

Los siguientes estados son reconocidos por el sistema:

- `Pendiente` - Importación registrada pero no iniciada
- `En_Verificacion` - En proceso de verificación en bodega
- `Previo_Pedimento` - Esperando pedimento
- `Pago_Impuestos` - Pagando impuestos aduaneros
- `En_Bodega` - Material en bodega
- `En_Transito` - En tránsito hacia destino final
- `Liberado` - Proceso completado exitosamente
- `Con_Incidencia` - Hay problemas o incidencias

## 📝 Ejemplo de Archivo CSV

```csv
id,material,status,estimatedArrival,pedimento,cartaPorte,numeroEconomico,vehicleType,reworkRequired,reworkCompleted,originalPallets,reworkedPallets,invoiceValue,customsDuty,freightCost,totalCost,currency
IMP-001,RPC,Pendiente,2025-11-15,123456789,CP-001,T-001,caja_chica,true,false,50,45,150000.00,22500.00,8500.00,180000.00,MXN
IMP-002,FILM,En_Verificacion,2025-11-20,987654321,CP-002,T-002,caja_grande,false,false,25,25,75000.00,11250.00,4200.00,90450.00,MXN
IMP-003,MALLA,Liberado,2025-11-10,456789123,CP-003,T-003,caja_chica,true,true,30,28,95000.00,14250.00,5700.00,114950.00,MXN
```

## 📁 Archivo de Ejemplo

Un archivo de ejemplo está disponible en `examples/importaciones-sample.csv` con datos de muestra.

## ⚠️ Consideraciones Importantes

### Antes de Cargar:
1. **Backup**: Asegúrate de tener un backup de la base de datos
2. **Formato**: Verifica que las fechas estén en formato YYYY-MM-DD
3. **IDs**: Los IDs deben ser únicos. Si existe un ID, se actualizará el registro
4. **Campos opcionales**: Puedes dejar campos vacíos, serán tratados como `null`

### Durante la Carga:
1. **Tiempo**: Grandes archivos pueden tomar varios minutos
2. **Conexión**: Mantén la conexión a internet estable
3. **No interrumpas**: No cierres la página durante la carga

### Después de la Carga:
1. **Verifica**: Revisa los resultados mostrados en pantalla
2. **Corrige errores**: Si hay errores, corrige el CSV y vuelve a cargar
3. **Documentos**: Sube documentos relacionados usando la sección de Documentos

## 🔧 Solución de Problemas

### Error: "Archivo no encontrado"
- Verifica que el archivo CSV existe y tiene permisos de lectura

### Error: "Formato inválido"
- Revisa que todas las columnas requeridas estén presentes
- Verifica que las fechas tengan formato correcto
- Asegúrate de que los valores booleanos sean `true` o `false`

### Error: "ID duplicado"
- Cada importación debe tener un ID único
- Si quieres actualizar una importación existente, usa el mismo ID

### Error: "Referencia no encontrada"
- Los IDs de agentes, bodegas, transportistas deben existir en la base de datos
- Puedes dejar estos campos vacíos si no tienes los IDs

## 📞 Soporte

Si encuentras problemas durante la carga:
1. Revisa los logs en la consola del navegador (F12)
2. Verifica el formato del archivo CSV
3. Contacta al administrador del sistema

## 🎯 Próximos Pasos

Después de cargar las importaciones:
1. Revisa las tareas en la sección **Logística**
2. Sube documentos relacionados en **Documentos**
3. Actualiza estados según el progreso real
4. Gestiona costos si es necesario

---

**Última actualización:** Noviembre 2025
**Versión:** 1.0
