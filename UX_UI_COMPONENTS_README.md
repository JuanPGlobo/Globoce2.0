# 🎨 GlobosCE - Componentes UX/UI

## Diseño de Interfaz Simplificada para Usuarios No Técnicos

Este documento presenta los componentes de interfaz de usuario diseñados específicamente para GlobosCE, enfocados en la **simplicidad extrema** y **experiencia intuitiva** para usuarios no técnicos.

## 🏗️ Arquitectura de Componentes

### 1. **MainSidebar** - Barra Lateral Colapsable
**Ubicación:** `src/components/layout/main-sidebar.tsx`

#### Características:
- ✅ Diseño minimalista con iconos Lucide React
- ✅ Colapsable con animaciones suaves
- ✅ Acciones rápidas (Nueva Importación, Buscar)
- ✅ Información del usuario
- ✅ Badges con notificaciones

#### Props:
```typescript
interface MainSidebarProps {
  isCollapsed: boolean;
  onToggle: () => void;
}
```

#### Uso:
```tsx
<MainSidebar isCollapsed={sidebarCollapsed} onToggle={toggleSidebar} />
```

---

### 2. **ImportWizard** - Wizard de Importación por Pasos
**Ubicación:** `src/components/import-wizard/import-wizard.tsx`

#### Características:
- ✅ **Paso 1:** Drag & Drop para archivos PDF
- ✅ **Paso 2:** Vista dual (PDF preview + datos extraídos editables)
- ✅ **Paso 3:** Resumen tipo "ticket" con totales
- ✅ Progreso visual con indicadores
- ✅ Animaciones de carga para simular IA
- ✅ Diseño responsive

#### Props:
```typescript
interface ImportWizardProps {
  isOpen: boolean;
  onClose: () => void;
  onComplete: (data: any) => void;
}
```

#### Estados Simulados:
- Subida de archivo (2 segundos)
- Extracción IA (3 segundos)
- Datos extraídos automáticamente

---

### 3. **TraceabilityTimeline** - Línea de Tiempo de Trazabilidad
**Ubicación:** `src/components/timeline/traceability-timeline.tsx`

#### Características:
- ✅ Línea horizontal con iconos en círculos
- ✅ Estados visuales: Gris (Pendiente), Azul (En proceso), Verde (Completado), Rojo (Error)
- ✅ Animación de pulso para estados activos
- ✅ Tooltips explicativos
- ✅ Información de progreso (X de Y completados)

#### Estados Disponibles:
```typescript
type TimelineStatus = 'pending' | 'in_progress' | 'completed' | 'error';
```

#### Props:
```typescript
interface TraceabilityTimelineProps {
  steps: TimelineStep[];
  className?: string;
}
```

#### Ejemplo de Datos:
```typescript
const steps = [
  {
    id: 'created',
    title: 'Operación Creada',
    description: 'La operación fue creada exitosamente',
    status: 'completed',
    timestamp: '2025-11-26T10:00:00Z'
  },
  // ... más pasos
];
```

---

### 4. **InventoryCardGrid** - Dashboard de Inventario (Vista Tarjetas)
**Ubicación:** `src/components/inventory/inventory-card-grid.tsx`

#### Características:
- ✅ **Grid de tarjetas** en lugar de tabla tradicional
- ✅ Barra de progreso visual por capacidad ocupada
- ✅ Estados de stock con colores intuitivos
- ✅ Tooltips explicativos para términos técnicos
- ✅ Estadísticas resumidas en el header
- ✅ Acciones contextuales (Ver, Editar)

#### Estados de Stock:
- 🟢 **Normal**: Stock adecuado
- 🟡 **Stock Bajo**: Por debajo del umbral mínimo
- 🔴 **Sin Stock**: Cantidad cero
- 🔵 **Sobre Stock**: Cerca de capacidad máxima

#### Props:
```typescript
interface InventoryCardGridProps {
  items: InventoryItem[];
  onViewDetails?: (item: InventoryItem) => void;
  onEdit?: (item: InventoryItem) => void;
  className?: string;
}
```

---

## 🎨 Sistema de Diseño

### Colores Principales:
- **Fondo:** `slate-50` (gris muy claro para reducir fatiga visual)
- **Texto principal:** `slate-900`
- **Texto secundario:** `slate-600`
- **Texto muted:** `slate-500`
- **Accent:** `blue-600` (acciones primarias)
- **Success:** `green-600`
- **Warning:** `amber-600`
- **Error:** `red-600`

### Tipografía:
- **Fuente principal:** Inter/Geist Sans (muy legible)
- **Tamaños:** Jerarquía clara con buen contraste
- **Peso:** Regular para texto, Medium/Semibold para títulos

### Animaciones:
- **Transiciones suaves:** `duration-300 ease-inOut`
- **Hover effects:** `hover:shadow-md`
- **Loading states:** Spinners y skeletons
- **Micro-interacciones:** Botones con feedback visual

---

## 🔧 Tecnologías Utilizadas

- **React 18** con hooks modernos
- **TypeScript** para type safety
- **Tailwind CSS** para styling
- **Lucide React** para iconos consistentes
- **Radix UI** (via shadcn/ui) para componentes accesibles
- **Framer Motion** para animaciones avanzadas (opcional)

---

## 📱 Características de Accesibilidad

### Tooltips Explicativos:
```tsx
<Tooltip>
  <TooltipTrigger>
    <span>¿Qué es un Pedimento?</span>
  </TooltipTrigger>
  <TooltipContent>
    <p>Documento aduanero oficial que registra la importación/exportación</p>
  </TooltipContent>
</Tooltip>
```

### Estados Visuales Claros:
- Iconos intuitivos para cada acción
- Colores semánticos (verde = bueno, rojo = problema)
- Texto claro y conciso
- Contraste adecuado para legibilidad

### Navegación Intuitiva:
- Sidebar colapsable para maximizar espacio
- Breadcrumbs cuando sea necesario
- Acciones contextuales en cada componente

---

## 🚀 Implementación Rápida

### 1. Instalar Dependencias:
```bash
npm install lucide-react framer-motion
```

### 2. Importar y Usar:
```tsx
import { MainSidebar } from '@/components/layout/main-sidebar';
import { ImportWizard } from '@/components/import-wizard/import-wizard';
import { TraceabilityTimeline } from '@/components/timeline/traceability-timeline';
import { InventoryCardGrid } from '@/components/inventory/inventory-card-grid';

// En tu layout principal
<MainSidebar isCollapsed={false} onToggle={() => {}} />

// En la página de importación
<ImportWizard
  isOpen={showWizard}
  onClose={() => setShowWizard(false)}
  onComplete={(data) => console.log('Import completed:', data)}
/>

// En el dashboard de operaciones
<TraceabilityTimeline steps={operationSteps} />

// En la página de inventario
<InventoryCardGrid
  items={inventoryItems}
  onViewDetails={(item) => navigateToDetails(item)}
  onEdit={(item) => openEditModal(item)}
/>
```

---

## 🎯 Beneficios del Diseño

### Para Usuarios No Técnicos:
- **Intuitivo:** Flujos guiados paso a paso
- **Visual:** Información presentada en tarjetas y gráficos
- **Contextual:** Ayuda integrada con tooltips
- **Predecible:** Estados claros y consistentes

### Para el Negocio:
- **Eficiencia:** Procesos automatizados con IA
- **Transparencia:** Trazabilidad completa de operaciones
- **Confianza:** Estados visuales claros reducen incertidumbre
- **Escalabilidad:** Componentes modulares y reutilizables

---

## 📋 Próximos Pasos

1. **Integrar con APIs reales** de GlobosCE
2. **Agregar más tooltips** explicativos
3. **Implementar notificaciones** en tiempo real
4. **Optimizar para móvil** con diseño responsive
5. **Agregar tests** de usabilidad

---

## 👥 Equipo de Diseño

- **Diseñador UX/UI Senior:** Especialista en sistemas logísticos complejos
- **Enfoque:** Simplicidad extrema para usuarios no técnicos
- **Metodología:** Design Thinking + Atomic Design
- **Herramientas:** Figma, React, Tailwind CSS

---

*Este sistema de componentes establece las bases para una interfaz de usuario excepcional que hace que los procesos complejos de importación/exportación sean accesibles y eficientes para todos los usuarios.*
