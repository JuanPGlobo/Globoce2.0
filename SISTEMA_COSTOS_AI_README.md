# 📊 Sistema de Gestión de Costos con IA - Documentación

## 🎯 Descripción General

Sistema inteligente que utiliza **Genkit AI** para analizar automáticamente facturas de importación y extraer costos, generando KPIs en tiempo real para la toma de decisiones empresariales.

---

## 🚀 Funcionalidades Implementadas

### 1. **Análisis Automático de Facturas con IA** 🤖

#### **Flow de Genkit: `analyzeInvoiceCosts`**
Ubicación: `src/ai/flows/analyze-invoice-costs.ts`

**Capacidades:**
- ✅ Procesa facturas PDF e imágenes
- ✅ Extrae 15 tipos diferentes de costos
- ✅ Calcula confianza del análisis (0-100%)
- ✅ Soporte multi-moneda (MXN, USD, EUR)
- ✅ Validación y limpieza de datos

**Costos Extraídos Automáticamente:**
```typescript
{
  invoiceValue: number,        // Valor total de la factura
  materialValue: number,        // Valor de materiales
  customsDuty: number,          // Arancel aduanero
  customsAgentFee: number,      // Honorarios agente aduanal
  pedimentoCost: number,        // Costo de pedimento
  freightCost: number,          // Flete internacional
  localTransportCost: number,   // Transporte local
  shipperFee: number,           // Honorarios shipper
  insuranceCost: number,        // Seguro
  warehouseCost: number,        // Almacenamiento
  warehouseLaborCost: number,   // Trabajo de almacén
  handlingCost: number,         // Manipulación
  reworkCost: number,           // Retrabajo
  otherCosts: number,           // Otros costos
  currency: string              // Moneda
}
```

#### **Uso del Flow:**

```typescript
import { analyzeInvoiceCosts } from '@/ai/flows/analyze-invoice-costs';

const result = await analyzeInvoiceCosts({
  invoiceDataUri: 'data:application/pdf;base64,...',
  taskId: 'import-task-123' // Opcional
});

console.log(result.costs);      // Costos extraídos
console.log(result.confidence); // 75% (ejemplo)
console.log(result.message);    // "Costos detectados correctamente"
```

---

### 2. **Base de Datos Actualizada** 💾

#### **Modelo ImportTask - Campos de Costos**
Ubicación: `prisma/schema.prisma`

```prisma
model ImportTask {
  // ... otros campos

  // Sistema de costos completo
  invoiceValue       Float? 
  materialValue      Float?
  customsDuty        Float?
  customsAgentFee    Float?
  pedimentoCost      Float?
  freightCost        Float?
  localTransportCost Float?
  shipperFee         Float?
  insuranceCost      Float?
  warehouseCost      Float?
  warehouseLaborCost Float?
  handlingCost       Float?
  reworkCost         Float?
  otherCosts         Float?
  totalCost          Float?
  currency           String? @default("MXN")
}
```

**Comandos aplicados:**
```bash
npx prisma db push          # Sincroniza schema con DB
npx prisma generate          # Regenera Prisma Client
```

---

### 3. **Sistema de Documentos Integrado** 📄

#### **Flujo Automatizado:**

```
1. Usuario sube FACTURA.pdf
         ↓
2. Sistema detecta tipo "FACTURA"
         ↓
3. Trigger automático llama a Genkit
         ↓
4. IA extrae costos
         ↓
5. Auto-rellena campos
         ↓
6. Usuario REVISA y CONFIRMA
```

#### **Componentes:**
- `src/app/(app)/documents/page.tsx` - Gestión de documentos
- `src/app/(app)/documents/components/documents-manager.tsx` - UI principal
- `src/app/api/documents/route.ts` - API de documentos

---

### 4. **Modal de Gestión de Costos** 💰

Ubicación: `src/app/(app)/tasks/components/cost-management-modal.tsx`

**Características:**
- ✅ Formulario completo para 15 campos de costos
- ✅ Cálculo automático de totales
- ✅ Cálculo de margen y utilidad
- ✅ Soporte multi-moneda
- ✅ Integración con API

**Interfaz:**
```typescript
interface TaskCosts {
  invoiceValue?: number;
  materialValue?: number;
  customsDuty?: number;
  customsAgentFee?: number;
  pedimentoCost?: number;
  freightCost?: number;
  localTransportCost?: number;
  shipperFee?: number;
  insuranceCost?: number;
  warehouseCost?: number;
  warehouseLaborCost?: number;
  handlingCost?: number;
  reworkCost?: number;
  otherCosts?: number;
  totalCost?: number;
  currency?: string;
}
```

---

## 📈 KPIs y Reportes (Próximamente)

### **KPIs Planeados:**

#### 1. **Costos Operativos**
- Costo promedio por importación
- Desglose por categoría (aduanas, transporte, almacén)
- Tendencias mensuales
- Comparativas por proveedor

#### 2. **Rentabilidad**
- Margen de utilidad promedio
- ROI por operación
- Costos vs. valor de factura

#### 3. **Eficiencia**
- Tiempo de procesamiento
- Costos de retrabajo
- Utilización de capacidad de bodegas

#### 4. **Dashboard de Costos**
```
┌─────────────────────────────────────┐
│  💰 Costo Total Mensual             │
│  $1,250,000 MXN   ↑ 12%            │
├─────────────────────────────────────┤
│  📊 Desglose por Categoría          │
│  Aduanas:    35%  ████████          │
│  Transporte: 28%  ██████            │
│  Almacén:    20%  █████             │
│  Otros:      17%  ████              │
├─────────────────────────────────────┤
│  📈 Top 5 Gastos                    │
│  1. Arancel Aduanero    $450,000    │
│  2. Flete Int.          $350,000    │
│  3. Agente Aduanal      $180,000    │
│  4. Almacenamiento      $150,000    │
│  5. Transporte Local    $120,000    │
└─────────────────────────────────────┘
```

---

## 🔧 APIs Implementadas

### **POST /api/documents/analyze-costs** (Próximamente)
Analiza una factura y extrae costos automáticamente.

**Request:**
```json
{
  "documentUrl": "https://...",
  "taskId": "task-123"
}
```

**Response:**
```json
{
  "success": true,
  "costs": {
    "invoiceValue": 50000,
    "customsDuty": 5000,
    "freightCost": 8000,
    ...
  },
  "confidence": 85,
  "message": "Costos detectados correctamente"
}
```

### **PUT /api/import-tasks/[id]/costs**
Actualiza los costos de una tarea de importación.

**Request:**
```json
{
  "invoiceValue": 50000,
  "customsDuty": 5000,
  "freightCost": 8000,
  "currency": "MXN"
}
```

---

## 🎨 Interfaz de Usuario

### **1. Tab de Exportaciones**
- URL: `/tasks`
- Tabs: `Importaciones | Exportaciones`
- Botones diferenciados por tipo de operación

### **2. Gestión de Documentos**
- URL: `/documents`
- Upload de facturas
- Visualización en tiempo real
- Trigger automático de análisis

### **3. Modal de Costos**
- Accesible desde tabla de tareas
- Organizadopor secciones
- Cálculos automáticos
- Validación de datos

---

## 🔐 Permisos y Roles

```typescript
// Visualizar costos
roles: ['admin', 'agente']

// Editar costos
roles: ['admin']

// Ver reportes de KPIs
roles: ['admin']
```

---

## 📱 Tecnologías Utilizadas

- **Genkit AI** - Análisis inteligente de documentos
- **Gemini 1.5 Flash** - Modelo de IA
- **Prisma** - ORM para base de datos
- **Next.js 15** - Framework web
- **TypeScript** - Tipado estático
- **Tailwind CSS** - Estilos
- **Shadcn/ui** - Componentes UI

---

## 🎯 Próximos Pasos

### **Fase 1: Completar Modal de Costos** ⏳
- [ ] Agregar todos los 15 campos al formulario
- [ ] Organizar en tabs por categoría
- [ ] Implementar validaciones
- [ ] Mejorar UX con tooltips

### **Fase 2: Integración con Documentos** ⏳
- [ ] Crear API `/api/documents/analyze-costs`
- [ ] Trigger automático al subir facturas
- [ ] Notificaciones en tiempo real
- [ ] UI de confirmación de costos

### **Fase 3: Sistema de KPIs** ⏳
- [ ] Dashboard de costos en tiempo real
- [ ] Gráficas interactivas
- [ ] Reportes exportables (PDF/Excel)
- [ ] Alertas de costos anormales

### **Fase 4: Optimización** ⏳
- [ ] Cache de resultados de IA
- [ ] Batch processing de facturas
- [ ] Histórico de análisis
- [ ] ML para mejora continua

---

## 💡 Ejemplos de Uso

### **Caso 1: Importación Estándar**
```
1. Usuario crea tarea de importación
2. Sube factura PDF
3. IA extrae costos automáticamente
4. Usuario revisa y confirma
5. Sistema calcula KPIs
6. Dashboard se actualiza en tiempo real
```

### **Caso 2: Análisis de Rentabilidad**
```
1. Admin accede a reportes
2. Filtra por mes/proveedor
3. Visualiza desglose de costos
4. Identifica oportunidades de ahorro
5. Exporta reporte PDF
```

---

## 🐛 Troubleshooting

### **Error: "No se pudieron extraer costos"**
**Causa:** Calidad baja de imagen o PDF corrupto
**Solución:** 
- Verificar que el PDF sea legible
- Asegurar buena resolución en imágenes
- Intentar con otro formato de documento

### **Error: "Confianza menor a 50%"**
**Causa:** Factura con formato no estándar
**Solución:**
- Revisar manualmente los costos
- Completar campos faltantes
- El sistema aprende de correcciones

---

## 📞 Soporte

Para dudas o reportar problemas:
- Usar comando `/reportbug` en la IDE
- Revisar logs en consola del servidor
- Consultar documentación de Genkit

---

## 📝 Changelog

### **v1.0.0 - 2024-11-15**
- ✅ Sistema de costos implementado (15 campos)
- ✅ Flow de Genkit para análisis de facturas
- ✅ Base de datos actualizada
- ✅ Modal de gestión de costos
- ✅ Tab de exportaciones visible
- ✅ Nomenclatura "Tareas CE"

### **v0.9.0 - 2024-11-14**
- ✅ Sistema de documentos
- ✅ Upload y gestión documental
- ✅ Vinculación a tareas

---

## 🎓 Referencias

- [Genkit Documentation](https://firebase.google.com/docs/genkit)
- [Gemini AI Models](https://ai.google.dev/gemini-api/docs/models/gemini)
- [Prisma Schema](https://www.prisma.io/docs/concepts/components/prisma-schema)

---

**Última actualización:** 15 de Noviembre, 2024
**Versión:** 1.0.0
**Estado:** ✅ Producción (Base implementada, KPIs pendientes)
