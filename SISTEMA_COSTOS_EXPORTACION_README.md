# 📦 Sistema de Gestión de Costos con IA - EXPORTACIONES

Sistema completo de análisis automático de costos para operaciones de **EXPORTACIÓN** usando Gemini AI.

---

## 🎯 DESCRIPCIÓN

Sistema inteligente que permite:
- ✅ Captura manual de 15 tipos de costos de exportación
- ✅ Análisis automático de facturas con IA (Gemini 1.5 Flash)
- ✅ Cálculos automáticos de totales, margen y utilidad
- ✅ Soporte multi-moneda (MXN, USD, EUR)
- ✅ API REST completa

---

## 💰 15 CAMPOS DE COSTOS (Específicos para Exportación)

### 📄 **Facturación**
1. `invoiceValue` - Valor total de la factura
2. `materialValue` - Valor de materiales/productos

### 🛃 **Aduanas (Exportación)**
3. `customsDuty` - Impuestos de exportación
4. `customsAgentFee` - Honorarios agente aduanal
5. `pedimentoCost` - Costo de pedimento de exportación

### 🚚 **Transporte**
6. `freightCost` - Flete internacional  
7. `localTransportCost` - Transporte local a puerto/aeropuerto
8. `shipperFee` - Honorarios forwarder/consolidador

### 📦 **Logística**
9. `packagingCost` - **Embalaje/paletizado** (clave en exportación)
10. `insuranceCost` - Seguro de exportación
11. `warehouseCost` - Almacenamiento previo
12. `handlingCost` - Manipulación y carga

### 📋 **Certificación**
13. `certificationCost` - **Certificados y permisos** (CO, fitosanitarios, etc.)

### 💰 **Otros**
14. `otherCosts` - Otros costos misceláneos
15. `totalCost` - **Total calculado automáticamente**
16. `currency` - Moneda (MXN/USD/EUR)

---

## 🗂️ ARCHIVOS DEL SISTEMA

### **1. Base de Datos**
```prisma
// prisma/schema.prisma
model ExportTask {
  // ... campos de costos
  invoiceValue      Float?
  materialValue     Float?
  customsDuty       Float?
  customsAgentFee   Float?
  pedimentoCost     Float?
  freightCost       Float?
  localTransportCost Float?
  shipperFee        Float?
  packagingCost     Float?     // ⭐ Único en exportación
  insuranceCost     Float?
  warehouseCost     Float?
  handlingCost      Float?
  certificationCost Float?     // ⭐ Único en exportación
  otherCosts        Float?
  totalCost         Float?
  currency          String?    @default("MXN")
}
```

### **2. Flow de Genkit AI**
```typescript
// src/ai/flows/analyze-export-invoice-costs.ts
export const analyzeExportInvoiceCosts = ai.defineFlow({
  name: 'analyzeExportInvoiceCosts',
  // Extrae 15 costos de facturas de exportación
  // Prompt especializado en certificaciones y embalaje
});
```

### **3. API Endpoints**

#### **Actualizar Costos Manualmente**
```typescript
PUT /api/export-tasks/{id}/costs
Body: {
  invoiceValue: 50000,
  packagingCost: 3000,
  certificationCost: 2500,
  // ... otros campos
}
```

#### **Analizar Factura con IA**
```typescript
POST /api/documents/analyze-export-costs
Body: {
  "invoiceDataUri": "data:application/pdf;base64,...",
  "taskId": "export-task-123"
}

Response: {
  "success": true,
  "costs": {
    "invoiceValue": 50000,
    "packagingCost": 3000,
    "certificationCost": 2500,
    // ... 15 campos
  },
  "confidence": 85,
  "taskUpdated": true
}
```

### **4. Modal UI**
```typescript
// src/app/(app)/tasks/components/export-cost-management-modal.tsx
<ExportCostManagementModal 
  taskId="export-123"
  isOpen={true}
  onClose={() => {}}
  onUpdate={() => {}}
/>
```

---

## 🔧 USO DEL SISTEMA

### **Opción 1: Captura Manual**

```tsx
// 1. Abrir modal de exportación
<ExportCostManagementModal taskId={taskId} ... />

// 2. Usuario ingresa costos manualmente
// 3. Sistema calcula totalCost automáticamente
// 4. Se guarda en BD
```

### **Opción 2: Análisis Automático con IA**

```typescript
// Desde el frontend
const analyzeInvoice = async (file: File, taskId: string) => {
  // Convertir archivo a base64
  const reader = new FileReader();
  reader.readAsDataURL(file);
  reader.onload = async () => {
    const base64 = reader.result as string;
    
    // Llamar API de análisis
    const response = await fetch('/api/documents/analyze-export-costs', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        invoiceDataUri: base64,
        taskId: taskId
      })
    });
    
    const result = await response.json();
    console.log(`Confianza: ${result.confidence}%`);
    console.log(`Costos extraídos:`, result.costs);
  };
};
```

---

## 📊 DIFERENCIAS: Exportación vs Importación

| Campo | Importación | Exportación | Notas |
|-------|-------------|-------------|-------|
| `customsDuty` | Aranceles de entrada | Impuestos de salida | Generalmente menor en export |
| `packagingCost` | ❌ No incluido | ✅ **Incluido** | **Crítico** en exportación |
| `certificationCost` | ❌ No incluido | ✅ **Incluido** | **Crítico** (CO, permisos) |
| `warehouseLaborCost` | ✅ Incluido | ❌ No incluido | No aplica en export |
| `reworkCost` | ✅ Incluido | ❌ No incluido | No aplica en export |

**Total de campos únicos:** 13 campos comunes + 2 específicos de exportación = 15 campos

---

## 🤖 PROMPT DE IA (Especializado)

El sistema usa un prompt específico para exportaciones que busca:

```
📦 EMBALAJE/PACKAGING:
- "packaging", "pallet", "paletizado", "embalaje"
- Costos de preparación para envío internacional

📋 CERTIFICACIONES:
- "certificate of origin" (CO)
- "phytosanitary certificate" (fitosanitario)
- "health certificate"
- "export permit"

🚚 FORWARDER:
- "freight forwarder", "forwarder fee"
- "consolidation fee"
```

---

## ⚙️ CONFIGURACIÓN

### **1. Variable de Entorno**
```bash
# .env
GOOGLE_GENAI_API_KEY=your_gemini_api_key_here
```

### **2. Migrar Base de Datos**
```bash
npx prisma db push
npx prisma generate
```

### **3. Verificar Archivos**
```
✅ prisma/schema.prisma (ExportTask con campos de costos)
✅ src/ai/flows/analyze-export-invoice-costs.ts
✅ src/app/api/export-tasks/[id]/costs/route.ts
✅ src/app/api/documents/analyze-export-costs/route.ts
✅ src/app/(app)/tasks/components/export-cost-management-modal.tsx
```

---

## 📈 CASOS DE USO

### **Caso 1: Exportación Regular**
```typescript
// Costos típicos de exportación terrestre a USA
{
  invoiceValue: 100000,      // Valor de venta
  materialValue: 75000,      // Costo de producción
  packagingCost: 5000,       // Embalaje para exportación
  certificationCost: 2500,   // CO + permisos
  freightCost: 8000,         // Flete a frontera
  customsAgentFee: 3500,     // Agente aduanal
  totalCost: 19000
}
// Margen: 81%
// Utilidad: $81,000
```

### **Caso 2: Exportación Marítima Internacional**
```typescript
{
  invoiceValue: 250000,
  packagingCost: 12000,      // Embalaje marítimo
  certificationCost: 5000,   // Múltiples certificados
  freightCost: 35000,        // Flete marítimo
  insuranceCost: 7500,       // Seguro internacional
  shipperFee: 8000,          // Forwarder + consolidación
  totalCost: 67500
}
// Margen: 73%
```

---

## 🔍 TROUBLESHOOTING

### **Error: "No se pueden extraer costos"**
```typescript
// Verificar:
1. API Key de Gemini configurada
2. Formato de archivo (PDF o imagen)
3. Tamaño del archivo (< 20MB)
4. Calidad de la imagen/PDF
```

### **Error: "Campo no existe en tipo ExportTask"**
```bash
# Regenerar Prisma Client
npx prisma generate
```

### **Costos no se actualizan**
```typescript
// Verificar que el endpoint recibe todos los campos
console.log('Costos enviados:', costs);
// Verificar respuesta del servidor
```

---

## 📚 PRÓXIMOS PASOS

### **Fase 1: Completada ✅**
- [x] Schema con 15 campos
- [x] Flow de Genkit AI
- [x] APIs completas
- [x] Modal UI funcional

### **Fase 2: Pendiente ⏳**
- [ ] Botón "Analizar con IA" en modal
- [ ] Trigger automático al subir factura
- [ ] Dashboard de KPIs de exportación
- [ ] Comparativas export vs import

### **Fase 3: Futuro 🔮**
- [ ] ML para predicción de costos
- [ ] Alertas de variación de costos
- [ ] Integración con facturación electrónica
- [ ] Reportes personalizados

---

## 🎓 EJEMPLOS COMPLETOS

### **Frontend: Usar Modal**
```tsx
import ExportCostManagementModal from '@/components/export-cost-management-modal';

function ExportTaskDetail({ taskId }) {
  const [showCostsModal, setShowCostsModal] = useState(false);
  
  return (
    <>
      <Button onClick={() => setShowCostsModal(true)}>
        💰 Gestionar Costos
      </Button>
      
      <ExportCostManagementModal
        taskId={taskId}
        isOpen={showCostsModal}
        onClose={() => setShowCostsModal(false)}
        onUpdate={() => {
          // Recargar datos de la tarea
          fetchTask();
        }}
      />
    </>
  );
}
```

### **Backend: Obtener Costos**
```typescript
// GET /api/export-tasks/{id}
const task = await prisma.exportTask.findUnique({
  where: { id },
  select: {
    invoiceValue: true,
    packagingCost: true,
    certificationCost: true,
    totalCost: true,
    currency: true,
    // ... todos los campos de costos
  }
});
```

---

## 🏆 CARACTERÍSTICAS CLAVE

✅ **15 campos de costos** específicos para exportación  
✅ **Análisis con IA** usando Gemini 1.5 Flash  
✅ **Cálculos automáticos** de totales y márgenes  
✅ **UI intuitiva** con categorías organizadas  
✅ **Multi-moneda** (MXN, USD, EUR)  
✅ **APIs REST** completas y documentadas  
✅ **TypeScript** con validación de tipos  
✅ **Campos únicos** (packaging, certification)  

---

## 📞 SOPORTE

Para dudas o problemas:
1. Revisar este README
2. Verificar configuración de API Key
3. Revisar logs del servidor
4. Verificar schema de Prisma

---

**Sistema de Costos de Exportación con IA - v1.0**  
*Implementación completada: Noviembre 2025*
