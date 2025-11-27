# 🧪 PLAN DE PRUEBAS END-TO-END - GlobosCE
## Sistema Integrado de Logística Importaciones/Exportaciones

**Fecha:** 18 de Noviembre, 2025
**Objetivo:** Validar funcionamiento completo del sistema de logística de importaciones/exportaciones
**Contexto:** Sistema recientemente implementado con inventario demo, 5 bodegas activas, capacidades inteligentes y trazabilidad completa

---

## 📋 VISIÓN GENERAL DEL PLAN

### Objetivos de Pruebas
1. **Inventarios sanos con documentación requerida**
2. **Crear tarea de importación completa**
3. **Crear tarea de exportación completa**
4. **Reportes e informes - KPIs y métricas**

### Cobertura de Pruebas
- ✅ Funcionalidad end-to-end
- ✅ Integración entre módulos
- ✅ Trazabilidad automática
- ✅ Validaciones y seguridad
- ✅ Roles y permisos
- ✅ Manejo de errores
- ✅ Rendimiento básico

---

## 🎯 PRUEBA 1: INVENTARIOS SANOS CON DOCUMENTACIÓN REQUERIDA

### Objetivo
Validar que el sistema tenga inventario inicial funcional con BOLs y facturas reales, distribuido en las 5 bodegas activas con ubicaciones reales.

### Escenario de Prueba: PT-01

**Dados:**
- Sistema inicializado con inventario demo
- 5 bodegas activas con capacidades definidas
- Materiales de prueba con documentación completa

**Cuando:** El usuario accede al módulo de inventario

**Entonces:** El sistema debe mostrar:

#### 🧪 Pasos de Prueba
1. **Acceder al Dashboard**
   - URL: `/dashboard`
   - Usuario: admin/admin o usuario con rol válido
   - Verificar: Login exitoso, dashboard carga correctamente

2. **Navegar a Inventario**
   - Menú: Inventario → Ver Inventario
   - Verificar: Página carga sin errores, muestra tabla de inventario

3. **Verificar Estructura de Inventario**
   ```typescript
   // Inventario esperado por bodega
   const expectedInventoryStructure = {
     bodega: {
       id: "warehouse-id",
       name: "Bodega LM Guadalajara", // Ubicación real
       capacity: 1000, // Capacidad máxima
       currentOccupation: "450/1000", // Ocupación actual
       activeMaterials: 25 // Materiales activos
     },
     materials: [
       {
         material: "RPC 6408 Azul",
         quantity: 800,
         pallets: 4,
         binnedInventory: true, // BOL y factura presentes
         createdFromInvoice: true,
         updatedAt: "fecha-reciente"
       }
     ]
   };
   ```

4. **Validar Capacidades de Bodega**
   - **Bodega LM Guadalajara:** 450/1000 tarimas (45%)
   - **Bodega LM Monterrey:** 320/800 tarimas (40%)
   - **Bodega LM Tijuana:** 500/1200 tarimas (42%)
   - **Bodega LM México Central:** 280/900 tarimas (31%)
   - **Bodega Centro de Distribución:** 200/600 tarimas (33%)
   - Verificar: Porcentajes calculados correctamente

5. **Verificar Materiales por Bodega**
   - Seleccionar cada bodega del dropdown
   - Endpoint: `GET /api/warehouses/[id]/inventory`
   - Verificar: Items aparecen con cantidades, paletas y documentación
   - Verificar: Suma de paletas no excede capacidad

6. **Validar Documentación Completa**
   - Para cada material en inventario:
     - ✅ BOL (Bill of Lading) presente
     - ✅ Factura (Invoice) presente
     - ✅ Fecha de creación/recepción válida
     - ✅ Trazabilidad del origen (importación anterior o carga inicial)

### Resultados Esperados PT-01
- ✅ 5 bodegas con ubicaciones reales activas
- ✅ Inventario distribuido según capacidades (total ~35-45% ocupación)
- ✅ Documentos BOL/factura presentes en todos los items
- ✅ Materiales frecuentes identificables por bodega
- ✅ API `/api/warehouses/[id]/inventory` funciona correctamente

**Criterios de Éxito:** 100% de bodegas con inventario válido y documentado

---

## 🎯 PRUEBA 2: CREAR TAREA DE IMPORTACIÓN COMPLETA

### Objetivo
Validar el flujo completo de importación desde creación hasta liberación automática de inventario, siguiendo las 8 fases del proceso real.

### Escenario de Prueba: PT-02

**Dados:**
- Usuario con rol admin
- Bodega con capacidad disponible
- Materiales disponibles para importación
- Actores: Admin, Agente Aduanal, Transportista, Bodega

#### 🧪 FASE 1: Creación de Importación (Admin - Estado: Pendiente → En_Verificacion)

**Pasos:**
1. **Acceder al Formulario de Creación**
   - URL: `/tasks`
   - Botón: "Nueva Importación"
   - Verificar: Formulario inteligente carga

2. **Seleccionar Bodega Destino**
   - Dropdown: Mostrar capacidad en tiempo real
   - Endpoint: `/api/warehouses/[id]/inventory`
   - Verificar: "450/1000 tarimas (45%)" se muestra
   - Verificar: Alerta si >80%

3. **Usar Sugerencias Inteligentes**
   - Endpoint: `/api/warehouses/[id]/materials`
   - Verificar: Top materiales frecuentes aparecen
   - Verificar: Promedios históricos visibles
   - Verificar: Stock actual por material

4. **Agregar Productos**
   - Material: "Film Stretch Negro"
   - Tarimas: 6 (promedio histórico)
   - Piezas: 1200
   - Factura: "FAC-TEST-001"
   - BOL: "BOL-TEST-001"
   - Verificar: Total tarimas ≤ 60 (capacidad vehículo)

5. **Asignar Recursos**
   - Bodega: Bodega LM Guadalajara (seleccionada)
   - Agente: Agente Pérez (de lista activa)
   - Transportista: Trans Del Norte (de lista activa)
   - Fecha estimada: [hoy + 7 días]

6. **Guardar Planeación**
   - Botón: "Guardar Planeación"
   - Verificar: POST a `/api/import-tasks`
   - Verificar: Estado inicial = "Pendiente"
   - Verificar: Actividades registradas:
     - ✅ CREATED
     - ✅ ASSIGNED (bodega, agente, transportista)
     - ✅ EXPECTED (inventario esperado)

#### 🧪 FASE 2: Previo Pedimento (Agente Aduanal - Estado: En_Verificacion → Previo_Pedimento)

**Pasos:**
1. **Login como Agente**
   - Usuario: agente_perez / password
   - Verificar: Dashboard filtrado para agentes

2. **Acceder Tarea Asignada**
   - Verificar: Tarea IMP-XXXX aparece en "Mis Tareas"
   - Endpoint: `/api/import-tasks/my-tasks?userRole=agente`

3. **Revisar Detalles y Subir Previo**
   - Ver productos asignados
   - Subir documento "previo_pedimento.pdf"
   - Calcular costos estimados
   - Botón: "Solicitar Revisión Admin"
   - Verificar: Estado cambia a "Previo_Pedimento"
   - Verificar: Actividad "DOCUMENT_UPLOADED" registrada

#### 🧪 FASE 3: Validación y Depósito (Admin - Estado: Previo_Pedimento → Pago_Impuestos)

**Pasos:**
1. **Revisar Previo como Admin**
   - Ver notificación en dashboard
   - Revisar documento subido
   - Ver costos calculados

2. **Aprobar y Depositar**
   - Botón: "Aprobar y Depositar"
   - Subir comprobante de pago
   - Monto pagado + fecha
   - Verificar: Estado = "Pago_Impuestos"
   - Verificar: Notificaciones enviadas a bodega y transportista

#### 🧪 FASE 4: Emisión de Pedimento (Agente - Estado: Pago_Impuestos → En_Transito)

**Pasos:**
1. **Generar Pedimento Final**
   - Número: "24-TEST-001"
   - Subir PDF del pedimento
   - Botón: "Emitir Pedimento"
   - Verificar: Campo `pedimento` guardado
   - Verificar: Actividad "DOCUMENT_UPLOADED" registrada

#### 🧪 FASE 5: Carta Porte (Transportista - Estado: En_Transito)

**Pasos:**
1. **Login como Transportista**
   - Usuario: transportista_1 / password
   - Verificar: Dashboard muestra entregas pendientes

2. **Subir Carta Porte**
   - Número carta porte: "CTP-TEST-001"
   - Número económico: "ECO-001"
   - Tipo vehículo: "Caja Grande"
   - Subir documento PDF
   - Verificar: Campos guardados correctamente

#### 🧪 FASE 6: Recepción en Bodega (Bodega - Estado: En_Transito → En_Bodega)

**Pasos:**
1. **Login como Bodega**
   - Usuario: bodega_guadalajara / password
   - Verificar: Dashboard muestra recepciones pendientes

2. **Confirmar Recepción**
   - Marcar materiales como recibidos
   - Sin retrabajo requerido
   - Subir fotos de evidencia
   - Botón: "Confirmar Recepción Completa"
   - Verificar: Estado = "En_Bodega"

#### 🧪 FASE 7: Liberación (Admin - Estado: En_Bodega → Liberado)

**Pasos:**
1. **Liberar Importación**
   - Verificar todo completo:
     - ✅ Pedimento emitido
     - ✅ Carta porte recibida
     - ✅ Mercancía en bodega
     - ✅ Sin retrabajos

2. **Confirmar Liberación**
   - Botón: "Liberar Importación"
   - Verificar: Estado final = "Liberado"
   - Verificar: Auto-update ejecutado automáticamente
   - Verificar: Inventario actualizado en bodega
   - Verificar: Actividad "INVENTORY_UPDATED" registrada
   - Verificar: Flag `inventoryUpdated = true`

### Resultados Esperados PT-02
- ✅ Tarea creada exitosamente con sugerencias inteligentes
- ✅ 8 fases completadas sin errores
- ✅ Roles cambian correctamente acceso
- ✅ Timeline registra todas las actividades
- ✅ Inventario actualizado automáticamente
- ✅ Notificaciones enviadas (dashboard/sistema)

**Criterios de Éxito:** Flujo completo funcional end-to-end

---

## 🎯 PRUEBA 3: CREAR TAREA DE EXPORTACIÓN COMPLETA

### Objetivo
Validar el flujo completo de exportación, incluyendo selección de inventario disponible, gestión de costos con IA, y liberación automática.

### Escenario de Prueba: PT-03

**Dados:**
- Usuario con rol admin
- Inventario disponible en bodega con stock suficiente
- Sistema de costos de exportación funcional
- Actores: Admin, Agente Aduanal, Transportista

#### 🧪 FASE 1: Creación de Exportación

**Pasos:**
1. **Acceder Formulario Exportación**
   - URL: `/tasks/export`
   - Botón: "Nueva Exportación"

2. **Seleccionar Bodega Origen**
   - Bodega con inventario disponible
   - Ver inventario actual `/api/warehouses/[id]/inventory`

3. **Agregar Productos de Inventario**
   - Usar materiales existentes en bodega
   - Verificar stock disponible
   - Calcular costos automáticamente

4. **Asignaciones**
   - Agente Aduanal disponible
   - Transportista internacional
   - Destino de exportación

5. **Guardar Exportación**
   - Estado inicial: "Pendiente"
   - Verificar actividades registradas

#### 🧪 FASES 2-4: Procesamiento Similar a Importación
- Previo pedimento por agente
- Validación admin
- Documentos aduanales

#### 🧪 FASE 5: Gestión de Costos con IA
- Usar `/api/export-tasks/[id]/costs`
- Analizar factura automáticamente
- Ver breakdown de costos

#### 🧪 FASE 6: Liberación Final
- Confirmar salida de mercancía
- Auto-update inventario (restar stock)
- Verificar trazabilidad completa

### Resultados Esperados PT-03
- ✅ Inventario seleccionado correctamente
- ✅ Costos exportación calculados con IA
- ✅ Inventario actualizado al liberar
- ✅ Timeline completo registrado

**Criterios de Éxito:** Flujo exportación funcional

---

## 🎯 PRUEBA 4: REPORTES E INFORMES - KPIs Y MÉTRICAS

### Objetivo
Validar que los reportes generen métricas precisas basadas en datos reales del sistema.

### Escenario de Prueba: PT-04

#### 🧪 Dashboard KPIs

**Pasos:**
1. **Acceder Dashboard**
   - URL: `/dashboard`
   - Verificar carga de widgets

2. **Validar Estadísticas**
   - Importaciones activas
   - Exportaciones activas
   - Envíos del mes
   - Ocupación de bodega

3. **Verificar Datos Reales**
   - Contar tareas en BD vs dashboard
   - Verificar cálculos de ocupación
   - Confirmar transacciones recientes

#### 🧪 Reportes de Costos

**Pasos:**
1. **Módulo Reportes**
   - URL: `/reports`
   - Sección: Costos

2. **Generar Reportes**
   - Por importación
   - Por exportación
   - Breakdown por tipo de costo

3. **Validar Datos**
   - Comparar con datos en BD
   - Verificar cálculos IA vs manuales
   - Confirmar totales

#### 🧪 Generación de Reportes

```typescript
// Reporte esperado
const expectedReport = {
  summary: {
    totalImports: 15,
    totalExports: 8,
    totalTransactions: 23,
    totalCost: "$2,450,000"
  },
  byWarehouse: [
    {
      warehouse: "LM Guadalajara",
      occupancy: "45%",
      value: "$850,000"
    }
  ],
  alerts: [
    "Bodega Monterrey >80% capacidad"
  ]
};
```

### Resultados Esperados PT-04
- ✅ Dashboard muestra datos precisos
- ✅ Reportes exportan correctamente
- ✅ KPIs calculados de datos reales
- ✅ Alertas funcionales

**Criterios de Éxito:** Reportes precisos y útiles

---

## 🧰 HERRAMIENTAS DE PRUEBA

### Entornos
- **Desarrollo:** Sistema local con datos demo
- **Testing:** Instancia staging si disponible
- **Producción:** Solo validación final

### Datos de Prueba
- **Usuarios:** Admin, Agente, Transportista, Bodega
- **Inventario:** 100+ items distribuidos en 5 bodegas
- **Tareas:** Múltiples estados representados
- **Documentos:** PDFs de prueba para upload

### Scripts de Preparación
```bash
# Preparar sistema para pruebas
npm run db:seed         # Datos base
npm run populate:system # Inventario completo
npm run test:inventory  # Verificar inventario
```

### Herramientas Manuales
- **API Testing:** Postman/Insomnia para endpoints
- **UI Testing:** Navegación manual por flujos
- **DB Validation:** Queries directas a SQLite
- **File Upload:** PDFs de prueba ~500KB

---

## 📊 CRITERIOS DE ÉXITO GENERALES

### Funcionalidad (100%)
- ✅ Todos los flujos end-to-end completados
- ✅ Sin errores críticos encontrados
- ✅ Recuperación de errores funcionando
- ✅ Timeline registra todas las actividades

### Rendimiento (85%+)
- ✅ Páginas cargan en <3 segundos
- ✅ APIs responden en <500ms
- ✅ Bases de datos sin locks prolongados
- ✅ Memoria estable durante uso

### Seguridad (100%)
- ✅ Autenticación requerida en todos los endpoints
- ✅ Validación de roles funcionando
- ✅ No acceso no autorizado posible
- ✅ Datos sensibles protegidos

### Trazabilidad (100%)
- ✅ Todas las acciones registradas
- ✅ Usuarios y roles identificados
- ✅ Timestamps precisos
- ✅ Metadata completa en actividades

---

## 📝 MATRIZ DE SEVERIDAD

### Crítico (Bloquea pruebas)
- ❌ Sistema no inicia
- ❌ Login/auth falla
- ❌ Base de datos corrupta
- ❌ Funcionalidades core rotas

### Alto (Impacto mayoritario)
- ❌ Flujos principales no funcionan
- ❌ APIs críticas fallan
- ❌ Permisos incorrectos
- ❌ Datos no persisten

### Medio (Funcionalidad limitada)
- ❌ UI errores que impiden uso
- ❌ Validaciones faltan
- ❌ Rendimiento lento
- ❌ Alertas no funcionan

### Bajo (Mejoras futuras)
- ❌ UX podría mejorar
- ❌ Características opcionales faltan
- ❌ Documentación incompleta
- ❌ Warnings innecesarios

---

## 🔄 EJECUCIÓN Y REPORTING

### Fases de Ejecución
1. **Preparación** (30 min): Setup datos, verificar sistema
2. **Pruebas Individ**uales (2 horas): PT-01, PT-02, PT-03, PT-04
3. **Pruebas End-to-End** (1 hora): Flujos completos
4. **Reportes y Análisis** (30 min): Documentar hallazgos

### Formato de Reporte
- ✅ PT-XX: PASSED / ❌ PT-XX: FAILED
- Descripción detallada del error
- Pasos para reproducir
- Severidad asignada
- Recomendaciones

### Tiempo Estimado
- **Total:** 4 horas de testing + 1 hora reportes
- **Ejecutor:** Tester manual con conocimientos del dominio
- **Entorno:** Windows 11 + VSCode + navegador moderno

---

## 🎯 VALIDACIÓN FINAL

Al completar todas las pruebas:

**✅ SISTEMA APTO PARA PRODUCCIÓN**
- Todos los flujos críticos funcionan
- Trazabilidad completa implementada
- Seguridad y permisos validados
- Documentación y soporte operativo completo

**📋 INFORME DE EJECUCIÓN**
- Fecha de ejecución
- Ejecutor
- Resultados por prueba
- Lista de defectos encontrados
- Recomendaciones para producción

---

*Plan de Pruebas creado: 18 de Noviembre, 2025*
*Sistema bajo prueba: GlobosCE v2.0 - Implementación Completa*
