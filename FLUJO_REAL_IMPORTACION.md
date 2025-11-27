# 🚚 Flujo Real de Importación - Diseño Completo

## 📋 CONTEXTO

**Capacidad típica:** 60 tarimas por vehículo
**Actores:** Admin, Agente Aduanal, Transportista, Bodega

---

## 🔄 FLUJO COMPLETO PASO A PASO

### FASE 1: PLANEACIÓN (Admin)
**Estado:** Pendiente → En_Verificacion

**Pantalla de Creación Mejorada:**
```
┌─────────────────────────────────────────────────┐
│ NUEVA IMPORTACIÓN                                │
├─────────────────────────────────────────────────┤
│                                                  │
│ 1. ORIGEN (Bodega Origen/Proveedor)            │
│    ├─ Seleccionar bodega destino                │
│    ├─ Ver capacidad: 450/1000 tarimas (45%)    │
│    └─ Alerta si > 80%                           │
│                                                  │
│ 2. MATERIALES SUGERIDOS (de esa bodega)        │
│    ┌──────────────────────────────────────┐    │
│    │ 📦 RPC 6408 Azul                     │    │
│    │    Importado: 15 veces               │    │
│    │    Promedio: 4 tarimas, 800 piezas   │    │
│    │    Stock actual: 1,200 piezas        │    │
│    │    [+ Agregar]                       │    │
│    ├──────────────────────────────────────┤    │
│    │ 📦 Film Stretch Negro                │    │
│    │    Importado: 12 veces               │    │
│    │    Promedio: 6 tarimas, 1,200 pzs    │    │
│    │    Stock actual: 500 piezas          │    │
│    │    [+ Agregar]                       │    │
│    └──────────────────────────────────────┘    │
│                                                  │
│ 3. PRODUCTOS AGREGADOS                          │
│    ┌──────────────────────────────────────┐    │
│    │ • RPC 6408 Azul                      │    │
│    │   Tarimas: [4] Piezas: [800]        │    │
│    │   Factura: [FAC-001] BOL: [BOL-001] │    │
│    ├──────────────────────────────────────┤    │
│    │ • Film Stretch Negro                 │    │
│    │   Tarimas: [6] Piezas: [1200]       │    │
│    │   Factura: [FAC-002] BOL: [BOL-002] │    │
│    └──────────────────────────────────────┘    │
│                                                  │
│ TOTAL TARIMAS: 10 / 60 (17% del vehículo)      │
│ ⚠️ Puedes agregar 50 tarimas más                │
│                                                  │
│ 4. ASIGNACIONES                                 │
│    ├─ Bodega Destino: [Bodega LM Guadalajara]  │
│    ├─ Agente Aduanal: [Agente Pérez]           │
│    ├─ Transportista: [Trans Del Norte]          │
│    └─ Fecha Estimada: [2024-11-20]             │
│                                                  │
│ 5. NOTAS                                        │
│    [Instrucciones especiales...]               │
│                                                  │
│ [Cancelar]  [Guardar Planeación] ✅            │
└─────────────────────────────────────────────────┘
```

**Al Guardar:**
- ✅ Crea ImportTask con estado "Pendiente"
- ✅ Registra actividad "CREATED"
- ✅ Registra actividad "ASSIGNED" (bodega, agente, transportista)
- ✅ Crea InventoryUpdate tipo "EXPECTED" (inventario esperado)
- ✅ **NOTIFICA** al agente aduanal (email/sistema)

---

### FASE 2: PREVIO PEDIMENTO (Agente Aduanal)
**Estado:** En_Verificacion

**Vista del Agente:**
```
┌─────────────────────────────────────────────────┐
│ TAREA ASIGNADA: IMP-2024-001                   │
├─────────────────────────────────────────────────┤
│                                                  │
│ PRODUCTOS A IMPORTAR:                           │
│  • RPC 6408 Azul - 4 tarimas, 800 piezas       │
│  • Film Stretch Negro - 6 tarimas, 1200 pzs    │
│                                                  │
│ ACCIONES DEL AGENTE:                            │
│  1. Revisar documentación                      │
│  2. Calcular aranceles                         │
│  3. Generar previo de pedimento                │
│  4. Subir previo [📎 Subir archivo]            │
│                                                  │
│ COSTOS ESTIMADOS:                               │
│  ├─ Valor factura: $______                     │
│  ├─ Arancel: $______                           │
│  ├─ Flete: $______                             │
│  └─ Total estimado: $______                    │
│                                                  │
│ [Solicitar Revisión Admin] 📤                   │
└─────────────────────────────────────────────────┘
```

**Al Solicitar Revisión:**
- ✅ Cambia estado a "Previo_Pedimento"
- ✅ Registra actividad "STATUS_CHANGED"
- ✅ Registra actividad "DOCUMENT_UPLOADED" (previo)
- ✅ Registra actividad "FIELD_UPDATED" (costos)
- ✅ **NOTIFICA** al admin

---

### FASE 3: VALIDACIÓN Y DEPÓSITO (Admin)
**Estado:** Previo_Pedimento → Pago_Impuestos

**Vista del Admin:**
```
┌─────────────────────────────────────────────────┐
│ VALIDAR PREVIO PEDIMENTO                        │
├─────────────────────────────────────────────────┤
│                                                  │
│ Previo recibido: [Ver documento 📄]            │
│ Costos estimados: $XX,XXX                      │
│                                                  │
│ ¿Aprobar previo?                                │
│ [❌ Rechazar] [✅ Aprobar y Depositar]          │
│                                                  │
│ Si Aprobar:                                     │
│  → Comprobante de pago: [📎 Subir]             │
│  → Monto pagado: $_______                      │
│  → Fecha de pago: [____]                       │
│                                                  │
│ [Confirmar Depósito] ✅                         │
└─────────────────────────────────────────────────┘
```

**Al Confirmar Depósito:**
- ✅ Cambia estado a "Pago_Impuestos"
- ✅ Registra actividad "STATUS_CHANGED"
- ✅ Registra actividad "DOCUMENT_UPLOADED" (comprobante)
- ✅ **NOTIFICA** a bodega (preparar recepción)
- ✅ **NOTIFICA** a transportista (acercarse a bodega)
- ✅ **NOTIFICA** a agente (deposito confirmado)

---

### FASE 4: INSTRUCCIONES (Admin a Bodega y Transportista)
**Estado:** Pago_Impuestos

**Notificación Automática a Bodega:**
```
📧 PREPARAR RECEPCIÓN - IMP-2024-001

Hola Bodega LM Guadalajara,

Se requiere preparar espacio para recibir:
• RPC 6408 Azul - 4 tarimas, 800 piezas
• Film Stretch Negro - 6 tarimas, 1200 piezas

TOTAL: 10 tarimas

El transportista Trans Del Norte llegará pronto.

Ver detalles: [Link al sistema]
```

**Notificación Automática a Transportista:**
```
📧 RECOGER MERCANCÍA - IMP-2024-001

Hola Trans Del Norte,

Por favor acercarse a:
Bodega: LM Guadalajara
Dirección: [...]

Materiales a transportar:
• RPC 6408 Azul - 4 tarimas
• Film Stretch Negro - 6 tarimas
TOTAL: 10 tarimas (17% de capacidad)

Contacto bodega: [Teléfono]

Ver detalles: [Link al sistema]
```

---

### FASE 5: EMISIÓN DE PEDIMENTO (Agente Aduanal)
**Estado:** Pago_Impuestos → En_Transito

**Vista del Agente:**
```
┌─────────────────────────────────────────────────┐
│ EMITIR PEDIMENTO FINAL                          │
├─────────────────────────────────────────────────┤
│                                                  │
│ Depósito confirmado ✅                          │
│                                                  │
│ EMITIR PEDIMENTO:                               │
│  ├─ Número de pedimento: [_____________]       │
│  ├─ Pedimento PDF: [📎 Subir]                  │
│  └─ Fecha de emisión: [____]                   │
│                                                  │
│ [Emitir Pedimento] ✅                           │
└─────────────────────────────────────────────────┘
```

**Al Emitir Pedimento:**
- ✅ Guarda número de pedimento
- ✅ Registra actividad "DOCUMENT_UPLOADED" (pedimento)
- ✅ Registra actividad "FIELD_UPDATED" (número)
- ✅ **NOTIFICA** a transportista (solicitar carta porte)

---

### FASE 6: CARTA PORTE (Transportista)
**Estado:** En_Transito

**Vista del Transportista:**
```
┌─────────────────────────────────────────────────┐
│ SUBIR CARTA PORTE                               │
├─────────────────────────────────────────────────┤
│                                                  │
│ Materiales en tránsito:                         │
│  • RPC 6408 Azul - 4 tarimas                   │
│  • Film Stretch Negro - 6 tarimas              │
│                                                  │
│ CARTA PORTE:                                    │
│  ├─ Número: [_____________]                    │
│  ├─ Documento: [📎 Subir]                      │
│  ├─ Número económico: [_____]                  │
│  └─ Tipo vehículo: [Caja Grande ▼]            │
│                                                  │
│ [Subir Carta Porte] ✅                          │
└─────────────────────────────────────────────────┘
```

**Al Subir Carta Porte:**
- ✅ Registra actividad "DOCUMENT_UPLOADED" (carta porte)
- ✅ Registra actividad "FIELD_UPDATED" (número, vehículo)
- ✅ **NOTIFICA** a admin y bodega

---

### FASE 7: RECEPCIÓN EN BODEGA (Personal de Bodega)
**Estado:** En_Transito → En_Bodega

**Vista de Bodega:**
```
┌─────────────────────────────────────────────────┐
│ CONFIRMAR RECEPCIÓN                             │
├─────────────────────────────────────────────────┤
│                                                  │
│ MATERIALES ESPERADOS:                           │
│  □ RPC 6408 Azul - 4 tar, 800 pzs  [✓ Recibido]│
│  □ Film Stretch - 6 tar, 1200 pzs  [✓ Recibido]│
│                                                  │
│ ¿Require retrabajo cualquier material?         │
│  [  ] Sí [✓] No                                 │
│                                                  │
│ FOTOS DE EVIDENCIA:                             │
│  [📷 Subir fotos]                               │
│                                                  │
│ [Confirmar Recepción Completa] ✅               │
└─────────────────────────────────────────────────┘
```

**Al Confirmar Recepción:**
- ✅ Cambia estado a "En_Bodega"
- ✅ Registra actividad "STATUS_CHANGED"
- ✅ Registra actividad "DOCUMENT_UPLOADED" (fotos)
- ✅ **NOTIFICA** a admin (mercancía en bodega)

---

### FASE 8: LIBERACIÓN (Admin)
**Estado:** En_Bodega → Liberado

**Vista del Admin:**
```
┌─────────────────────────────────────────────────┐
│ LIBERAR IMPORTACIÓN                             │
├─────────────────────────────────────────────────┤
│                                                  │
│ TODO COMPLETO:                                  │
│  ✅ Pedimento emitido                           │
│  ✅ Carta porte recibida                        │
│  ✅ Mercancía en bodega                         │
│  ✅ Sin retrabajos                              │
│                                                  │
│ [Liberar Importación] ✅                        │
└─────────────────────────────────────────────────┘
```

**Al Liberar:**
- ✅ Cambia estado a "Liberado"
- ✅ Registra actividad "STATUS_CHANGED"
- ✅ **AUTOMÁTICAMENTE** actualiza inventario (con transacción segura)
- ✅ Registra InventoryUpdate tipo "AUTO_UPDATE"
- ✅ Registra actividad "INVENTORY_UPDATED"
- ✅ Marca `inventoryUpdated = true`
- ✅ **NOTIFICA** a todos (operación completada)

---

## 🔔 SISTEMA DE NOTIFICACIONES

### Canales
1. **Email** (implementación futura)
2. **Dashboard** (contador de notificaciones)
3. **Timeline** (visible para todos)

### Tipos de Notificación por Rol

**Admin:**
- Previo pedimento listo para revisión
- Mercancía recibida en bodega
- Cualquier incidencia

**Agente Aduanal:**
- Nueva tarea asignada
- Depósito confirmado
- Solicitud de pedimento

**Transportista:**
- Acercarse a bodega
- Solicitud de carta porte

**Bodega:**
- Preparar recepción
- Confirmar llegada de mercancía

---

## 📊 DASHBOARD POR ROL

### Admin
```
┌─────────────────────────────────────────┐
│ MIS TAREAS                              │
├─────────────────────────────────────────┤
│ Pendientes: 5                           │
│ En verificación: 3                      │
│ Requieren acción: 2 ⚠️                  │
└─────────────────────────────────────────┘
```

### Agente Aduanal
```
┌─────────────────────────────────────────┐
│ TAREAS ASIGNADAS                        │
├─────────────────────────────────────────┤
│ Pendiente previo: 2                     │
│ Pendiente pedimento: 1                  │
│ Completadas hoy: 3                      │
└─────────────────────────────────────────┘
```

### Transportista
```
┌─────────────────────────────────────────┐
│ MIS ENTREGAS                            │
├─────────────────────────────────────────┤
│ Pendiente recoger: 1                    │
│ En tránsito: 2                          │
│ Pendiente carta porte: 1 ⚠️             │
└─────────────────────────────────────────┘
```

### Bodega
```
┌─────────────────────────────────────────┐
│ MI BODEGA                               │
├─────────────────────────────────────────┤
│ Recepciones pendientes: 2               │
│ Capacidad: 450/1000 (45%)               │
│ Materiales sin confirmar: 1 ⚠️          │
└─────────────────────────────────────────┘
```

---

## 🎯 MEJORAS CLAVE DEL FORMULARIO

### 1. Sugerencias Inteligentes
- Usa `/api/warehouses/[id]/materials`
- Muestra top 20 materiales frecuentes
- Datos históricos (promedios, frecuencia)
- Stock actual

### 2. Información de Capacidad
- Usa `/api/warehouses/[id]/inventory`
- Muestra % de ocupación en tiempo real
- Alerta si > 80%
- Calcula tarimas totales vs 60 disponibles

### 3. Registro Automático
- Cada cambio registra actividad
- Timeline completo visible
- Trazabilidad total

### 4. Validaciones Inteligentes
- No permite > 60 tarimas sin advertencia
- Valida que bodega tenga capacidad
- Valida documentos requeridos por fase

---

## 📝 IMPLEMENTACIÓN SUGERIDA

### Prioridad 1 (Esencial)
1. ✅ Mejorar formulario de creación con sugerencias
2. ✅ Registro automático de actividades al crear
3. ✅ Integrar información de bodega (capacidad, materiales)
4. ✅ Cálculo de tarimas vs capacidad vehículo

### Prioridad 2 (Importante)
5. Dashboard personalizado por rol
6. Notificaciones en sistema (contador)
7. Vistas filtradas automáticas
8. Botones de acción según fase

### Prioridad 3 (Futuro)
9. Notificaciones por email
10. App móvil para transportistas
11. Escaneo QR de documentos
12. Firmas digitales

---

*Diseño del flujo real: 14 de Noviembre, 2025*
*Basado en operaciones reales del cliente*
