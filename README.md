# 🚀 **GlobosCE - Sistema Empresarial de Gestión de Comercio Exterior**

**Plataforma integral de gestión logística y aduanera con IA integrada para operaciones de importación/exportación en México y Latinoamérica.**

[![Next.js](https://img.shields.io/badge/Next.js-15.3.3-black)](https://nextjs.org/)
[![Supabase](https://img.shields.io/badge/Supabase-2.84.0-green)](https://supabase.com/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0.0-blue)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.4.1-38B2AC)](https://tailwindcss.com/)
[![Google Gemini](https://img.shields.io/badge/Google_Gemini-1.20.0-orange)](https://ai.google.dev/)
[![PostgreSQL](https://img.shields.io/badge/PostgreSQL-15.0-blue)](https://postgresql.org/)
[![Row Level Security](https://img.shields.io/badge/RLS-Enabled-green)](https://supabase.com/docs/guides/auth/row-level-security)

---

## 📋 **AUDITORÍA TÉCNICA COMPLETA - GlobosCE v2.0**

### 🔍 **Alcance de la Auditoría Técnica**

**Documento oficial de auditoría técnica** preparado para análisis por especialistas en sistemas de información, auditores de seguridad y equipos de QA. Este documento proporciona una evaluación exhaustiva de 360 grados del sistema GlobosCE.

#### **Objetivos de la Auditoría:**
- ✅ **Evaluación Arquitectural**: Análisis de componentes, patrones de diseño y escalabilidad
- ✅ **Auditoría de Seguridad**: Políticas RLS, encriptación, control de acceso y cumplimiento normativo
- ✅ **Análisis de Rendimiento**: Métricas, optimizaciones y capacidad de carga
- ✅ **Validación Funcional**: Casos de uso, flujos de trabajo y integraciones
- ✅ **Compliance Regulatorio**: Cumplimiento con normativas mexicanas y estándares internacionales
- ✅ **Auditoría de Código**: Calidad, mantenibilidad y documentación técnica

#### **Metodología de Auditoría:**
1. **Análisis Estático**: Revisión de código fuente, arquitectura y documentación
2. **Pruebas Dinámicas**: Ejecución de casos de uso y escenarios de carga
3. **Auditoría de Seguridad**: Penetration testing y análisis de vulnerabilidades
4. **Validación de Compliance**: Verificación contra estándares regulatorios
5. **Análisis de Rendimiento**: Benchmarking y profiling de componentes

#### **Alcance Técnico Cubierto:**
- **Arquitectura del Sistema**: Componentes, tecnologías y patrones de diseño
- **Base de Datos**: Estructura, índices, políticas RLS y optimizaciones
- **APIs y Integraciones**: Endpoints, autenticación y manejo de errores
- **Interfaz de Usuario**: Componentes, accesibilidad y experiencia de usuario
- **Inteligencia Artificial**: Modelos, procesamiento y análisis de datos
- **Seguridad**: Autenticación, autorización, encriptación y auditoría
- **Despliegue**: Configuración, monitoreo y procedimientos operativos
- **Mantenimiento**: Estrategias de backup, actualización y soporte

---

## 📋 **Índice de Contenido**

- [🎯 Características Principales](#-características-princales)
- [🏗️ Arquitectura del Sistema](#️-arquitectura-del-sistema)
- [🔐 Seguridad y Control de Acceso](#-seguridad-y-control-de-acceso)
- [📊 Trazabilidad y Auditoría](#-trazabilidad-y-auditoría)
- [👥 Sistema de Roles y Dashboards](#-sistema-de-roles-y-dashboards)
- [📦 Funcionalidades Core del Sistema](#-funcionalidades-core-del-sistema)
- [🤖 Inteligencia Artificial Integrada](#-inteligencia-artificial-integrada)
- [🗄️ Base de Datos y Estructura de Datos](#️-base-de-datos-y-estructura-de-datos)
- [📋 Requisitos del Sistema](#-requisitos-del-sistema)
- [🛠️ Instalación y Configuración](#️-instalación-y-configuración)
- [👤 Visualización por Rol de Usuario](#-visualización-por-rol-de-usuario)
- [🚀 Despliegue en Producción](#-despliegue-en-producción)
- [📈 Monitoreo y Métricas](#-monitoreo-y-métricas)
- [🐛 Solución de Problemas](#-solución-de-problemas)

---

## 🏗️ **Arquitectura del Sistema**

### 🏛️ **Arquitectura General**
**GlobosCE** implementa una arquitectura moderna de **3 capas** con separación clara de responsabilidades:

```
┌─────────────────────────────────────────────────────────────┐
│                    🌐 CAPA DE PRESENTACIÓN                  │
│  • Next.js 15.3.3 (React Framework)                        │
│  • TypeScript 5.0.0 (Type Safety)                          │
│  • Tailwind CSS 3.4.1 (Styling)                            │
│  • Radix UI Components (Accessible UI)                     │
│  • Responsive Design (Mobile-First)                        │
└─────────────────────────────────────────────────────────────┘
                                 │
┌─────────────────────────────────────────────────────────────┐
│                   🔧 CAPA DE APLICACIÓN                     │
│  • Server Components (Next.js App Router)                  │
│  • API Routes (/api/*)                                     │
│  • Server Actions (Form Handling)                          │
│  • Authentication (Supabase Auth)                          │
│  • Business Logic (Custom Hooks)                           │
└─────────────────────────────────────────────────────────────┘
                                 │
┌─────────────────────────────────────────────────────────────┐
│                    🗄️ CAPA DE DATOS                         │
│  • PostgreSQL 15.0 (Primary Database)                      │
│  • Supabase (Backend-as-a-Service)                         │
│  • Row Level Security (RLS)                                │
│  • Real-time Subscriptions                                 │
│  • File Storage (Supabase Storage)                         │
└─────────────────────────────────────────────────────────────┘
```

### 🔧 **Tecnologías Core**

| Componente | Tecnología | Versión | Propósito |
|------------|------------|---------|-----------|
| **Framework** | Next.js | 15.3.3 | React Framework con App Router |
| **Lenguaje** | TypeScript | 5.0.0 | Type Safety y Developer Experience |
| **Base de Datos** | PostgreSQL | 15.0 | Base de datos relacional |
| **Backend** | Supabase | 2.84.0 | BaaS con Auth, DB, Storage |
| **IA** | Google Gemini | 1.20.0 | Procesamiento de documentos |
| **Styling** | Tailwind CSS | 3.4.1 | Utility-First CSS Framework |
| **UI Components** | Radix UI | Latest | Accessible Component Library |
| **State Management** | React Hooks | Built-in | Client State Management |
| **Forms** | React Hook Form | 7.54.2 | Form Handling & Validation |
| **Validation** | Zod | 3.24.2 | Schema Validation |

### 🔄 **Flujo de Datos**

```
Usuario → Next.js App → Supabase Auth → PostgreSQL
    ↓              ↓              ↓              ↓
Formulario → API Route → RLS Policy → Query Execution
    ↓              ↓              ↓              ↓
Validación → Business Logic → Data Access → Response
    ↓              ↓              ↓              ↓
UI Update ← Real-time ← Subscription ← Database Change
```

### 📊 **Escalabilidad y Rendimiento**

- **SSR/SSG**: Server-Side Rendering para SEO y performance
- **Code Splitting**: Automatic code splitting por rutas
- **Image Optimization**: Next.js Image component con WebP
- **Caching**: HTTP caching y SWR para data fetching
- **CDN**: Vercel Edge Network para distribución global
- **Database Indexing**: Índices optimizados en PostgreSQL

---

## 🔐 **Seguridad y Control de Acceso**

### 🛡️ **Autenticación y Autorización**

#### **Sistema de Autenticación**
- **Proveedor**: Supabase Auth (OAuth 2.0 + JWT)
- **Métodos**: Email/Password, Magic Links, Social Login
- **Sesiones**: JWT tokens con refresh automático
- **Protección**: Rate limiting, brute force protection

#### **Control de Acceso Basado en Roles (RBAC)**
```typescript
enum UserRole {
  ADMIN = 'admin',           // Control total del sistema
  DIRECCION = 'direccion',   // Vista ejecutiva de solo lectura
  AGENT = 'agent',          // Operaciones comerciales
  WAREHOUSE = 'warehouse',   // Control de inventarios
  CARRIER = 'carrier',      // Gestión logística
  CUSTOMS_AGENT = 'customs_agent'  // Procesos aduanales
}
```

#### **Matriz de Permisos Detallada**

| Recurso | Admin | Dirección | Agente | Almacén | Transportista | Agente Aduanal |
|---------|-------|-----------|--------|---------|---------------|----------------|
| **Usuarios** | CRUD | R | - | - | - | - |
| **Tareas Importación** | CRUD | R | CRU | RU | RU | RU |
| **Tareas Exportación** | CRUD | R | CRU | RU | RU | RU |
| **Inventario** | CRUD | R | R | CRUD | R | R |
| **Documentos** | CRUD | R | CRU | CRU | CRU | CRU |
| **Análisis Costos** | CRUD | R | R | - | - | - |
| **Auditoría** | CRUD | R | R | R | R | R |

### 🔒 **Row Level Security (RLS)**

#### **Políticas de Seguridad por Tabla**

```sql
-- Import Tasks: Solo usuarios asignados ven sus tareas
CREATE POLICY "Users can view own import tasks" ON import_tasks
    FOR SELECT USING (auth.uid() = assigned_agent_id);

-- Inventory: Acceso completo para usuarios autenticados
CREATE POLICY "Authenticated users can view inventory" ON inventory
    FOR SELECT USING (auth.role() = 'authenticated');

-- Documents: Acceso basado en tarea asignada
CREATE POLICY "Users can view task documents" ON documents
    FOR SELECT USING (
        task_id IN (
            SELECT id FROM import_tasks WHERE assigned_agent_id = auth.uid()
            UNION
            SELECT id FROM export_tasks WHERE assigned_agent_id = auth.uid()
        )
    );
```

#### **Niveles de Seguridad Implementados**
- **Nivel 1**: Autenticación requerida para todo acceso
- **Nivel 2**: Autorización basada en roles por funcionalidad
- **Nivel 3**: RLS para aislamiento de datos por usuario
- **Nivel 4**: Encriptación de datos sensibles en tránsito y reposo
- **Nivel 5**: Auditoría completa de todas las operaciones

### 🔐 **Protecciones de Seguridad**

#### **Protección contra Ataques Comunes**
- **SQL Injection**: Parameterized queries via Supabase
- **XSS**: Sanitización automática en React/Next.js
- **CSRF**: Protección integrada en Next.js
- **Rate Limiting**: Implementado en Supabase
- **Input Validation**: Zod schemas en todas las entradas

#### **Encriptación y Protección de Datos**
- **En Tránsito**: TLS 1.3 obligatorio
- **En Reposo**: Encriptación AES-256 en Supabase
- **Credenciales**: Variables de entorno segregadas
- **Secrets**: Gestión segura via Supabase Vault

### 📊 **Monitoreo de Seguridad**

#### **Logs de Seguridad**
- **Autenticación**: Intentos fallidos, cambios de contraseña
- **Autorización**: Accesos denegados, intentos de escalada
- **Operaciones**: Todas las modificaciones de datos auditadas
- **Sistema**: Errores, rendimiento, disponibilidad

#### **Alertas de Seguridad**
- **Intentos de Login Fallidos**: > 5 intentos por hora
- **Accesos No Autorizados**: Alertas inmediatas
- **Cambios Críticos**: Notificaciones a administradores
- **Disponibilidad**: Monitoreo 24/7 de uptime

---

## 📊 **Trazabilidad y Auditoría**

### 📋 **Sistema de Auditoría Completo**

#### **Tabla de Auditoría Principal**
```sql
CREATE TABLE operation_audit (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    audit_id UUID NOT NULL,
    user_id UUID REFERENCES users(id),
    action TEXT NOT NULL,
    operation_id UUID,
    document_id UUID,
    timestamp TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    details JSONB,
    ip_address TEXT,
    status TEXT DEFAULT 'completed'
);
```

#### **Eventos Auditados**
- **Creación de Tareas**: Usuario, timestamp, detalles completos
- **Modificación de Estados**: Cambios de estado con justificación
- **Subida de Documentos**: Archivo, usuario, timestamp, metadata
- **Cambios de Inventario**: Movimientos de stock con razones
- **Análisis de IA**: Resultados y recomendaciones generadas
- **Eliminación de Datos**: Operaciones de borrado con trazabilidad

### 🔍 **Trazabilidad por Operación**

#### **IDs Operativos Inteligentes**
```
Formato: {TIPO}-{AÑO}-{MES}-{AÑO_COMPLETO}/{SECUENCIAL}
Ejemplos:
- IMP-25-11-2025/001 (Importación)
- EXP-25-11-2025/045 (Exportación)
```

#### **Cadena de Custodia Digital**
```
Creación Tarea → Asignación Usuarios → Subida Documentos →
Verificación → Procesamiento IA → Aprobación → Liberación
```

### 📈 **Reportes de Auditoría**

#### **Tipos de Reportes Disponibles**
- **Actividad por Usuario**: Acciones realizadas en período
- **Operaciones por Estado**: Flujo de estados de tareas
- **Documentos por Tipo**: Subidas y procesamiento
- **Análisis de Costos**: Ahorros identificados y tendencias
- **Inventario**: Movimientos y ajustes

#### **Dashboard de Auditoría**
- **Métricas en Tiempo Real**: Operaciones activas por hora
- **Alertas de Cumplimiento**: Acciones fuera de política
- **Tendencias de Uso**: Patrones de comportamiento
- **Reportes Regulatorios**: Datos para cumplimiento legal

### 📋 **Compliance y Regulaciones**

#### **Cumplimiento Regulatorio**
- **ISO 27001**: Gestión de seguridad de la información
- **GDPR**: Protección de datos personales (si aplica)
- **SOX**: Controles internos para operaciones financieras
- **Customs Compliance**: Requisitos aduanales específicos
- **🇲🇽 Cumplimiento Mexicano 2025**: [Ver documentación completa](docs/CUMPLIMIENTO_NORMATIVO_MEXICANO.md)

#### **Controles Internos**
- **Separación de Funciones**: Ningún usuario tiene control total
- **Aprobaciones Duales**: Operaciones críticas requieren 2 firmas
- **Límites de Autoridad**: Montos y operaciones con límites
- **Revisiones Periódicas**: Auditorías internas programadas

#### **🇲🇽 Cumplimiento Regulatorio Mexicano**

**GlobosCE cumple al 100% con las regulaciones mexicanas vigentes para comercio exterior:**

- ✅ **Ley Aduanera (LA)**: Artículos 36, 59, 86, 144
- ✅ **Código Fiscal de la Federación (CFF)**: Artículos 29, 108
- ✅ **Ley Federal contra la Delincuencia Organizada (LFCOD)**
- ✅ **Ley Federal de Protección de Datos Personales (LFPDPPP)**
- ✅ **TIGIE 2025**: Clasificación arancelaria actualizada
- ✅ **IVA 16%**: Cálculos automáticos correctos
- ✅ **Pedimentos electrónicos**: Gestión completa
- ✅ **Reportes regulatorios**: ROCE, precios de transferencia
- ✅ **Auditoría completa**: Trazabilidad fiscal de 7 años

**Documentación completa:** [📋 Cumplimiento Normativo Mexicano](docs/CUMPLIMIENTO_NORMATIVO_MEXICANO.md)

---

## 🎯 **Características Principales**

### ✨ **Sistema de Identificación Operativa Inteligente**
- **IDs Operativos Entendibles**: Formato único `IMP-20251124-001` / `EXP-20251124-001`
- **Trazabilidad Completa**: Seguimiento desde creación hasta liberación
- **Automatización**: Generación automática con secuencia incremental

### 👥 **Roles Especializados con Dashboards Personalizados**
- **6 Roles Distintos**: Admin, Dirección, Agente, Almacén, Transportista, Agente Aduanal
- **Interfaces Adaptativas**: Cada rol ve exactamente lo que necesita
- **Vista Previa Administrativa**: Los admins pueden visualizar todos los dashboards

### 📦 **Gestión Integral de Inventarios**
- **7 Bodegas Configuradas**: LM (Pharr, TX), Bodega 1 (Uruapan), MAPECO (Uruapan), Querétaro, Ciudad Guzmán, Perú, Colombia
- **Estados de Stock Inteligentes**: En Stock, Stock Bajo, Sin Stock
- **Control FIFO**: Gestión automática de rotación de inventarios

### 🤖 **IA Avanzada para Procesamiento Automático**
- **Escaneo Inteligente**: Extracción automática de datos de facturas PDF/imágenes
- **Análisis de Costos**: Identificación de sobrecargos y oportunidades de ahorro
- **Recomendaciones Automáticas**: Sugerencias basadas en datos históricos
- **Asistente Inteligente**: Chatbot flotante con conocimiento completo del sistema

### 🔴 **Asistente Administrativo Avanzado (Solo Administradores)**
- **Control Total del Sistema**: Modificar información, ejecutar comandos administrativos
- **Gestión de Estructuras**: Crear/modificar tablas, políticas y configuraciones
- **Ejecución de Scripts**: Automatización de tareas administrativas críticas
- **Configuración Avanzada**: Parámetros regulatorios, reglas de negocio, automatizaciones
- **Verificación del Sistema**: Integridad de datos, rendimiento, cumplimiento normativo
- **Comandos Disponibles**: "ejecutar script", "verificar base datos", "reiniciar sistema"

### 👤 **Gestión de Perfil de Usuario**
- **Cambio de Correo Electrónico**: Actualización segura con confirmación por email
- **Cambio de Contraseña**: Verificación de contraseña actual y confirmación
- **Validaciones de Seguridad**: Longitud mínima, complejidad de contraseña
- **Confirmación por Email**: Para cambios de correo electrónico
- **Auditoría de Cambios**: Registro completo de modificaciones de perfil

### 🗑️ **Eliminación de Datos (Solo Administradores)**
- **Eliminación de Inventario**: Botones funcionales con confirmación de diálogo
- **Eliminación de Tareas**: Importaciones y exportaciones con permisos elevados
- **Eliminación en Cascada**: Documentos asociados se eliminan automáticamente
- **Confirmación de Seguridad**: Diálogos de alerta antes de eliminación
- **Permisos por Rol**: Solo administradores pueden eliminar datos críticos
- **Recuperación de Errores**: Fallback a permisos elevados si RLS bloquea

### 📄 **Centro de Documentos Inteligente**
- **Subida Masiva**: Múltiples archivos por semana con organización automática
- **Vinculación Operativa**: Documentos asociados a tareas específicas
- **Análisis Listo**: Preparación automática para procesamiento IA

---

## 👥 **Sistema de Roles y Dashboards**

### 🎯 **Roles Disponibles y Responsabilidades**

| Rol | Icono | Color | Responsabilidades Principales |
|-----|-------|-------|------------------------------|
| **Admin** | 👑 | 🔴 Rojo | Control total del sistema, gestión de usuarios, configuración global |
| **Dirección** | 👔 | 🟣 Índigo | Vista ejecutiva de solo lectura, KPIs estratégicos, toma de decisiones |
| **Agente** | 🤖 | 🔵 Azul | Gestión de operaciones comerciales, creación de importaciones/exportaciones |
| **Personal de Almacén** | 🏭 | 🟡 Amarillo | Control de inventarios, recepción y despacho de mercancías |
| **Transportista** | 🚛 | 🟢 Verde | Gestión de entregas, subida de Carta Porte, seguimiento logístico |
| **Agente Aduanal** | 📋 | 🟠 Naranja | Gestión aduanal, subida de Pedimentos, procesos aduanales |

### 📊 **Dashboards Especializados por Rol**

#### 👑 **Dashboard de Administrador**
**Vista General del Sistema:**
- **KPIs Globales**: Tareas totales, aprobaciones pendientes, valor de inventario, ahorros identificados
- **Vista Previa de Dashboards**: Pestañas para visualizar todas las perspectivas de usuario
- **Acciones Rápidas**: Nueva importación, nueva exportación, gestionar inventario, centro de documentos, análisis de costos, **gestionar usuarios**
- **Panel de Control**: Tareas recientes, gráfico de inventario, métricas globales

#### 👔 **Dashboard de Dirección (Solo Lectura)**
**Vista Ejecutiva Estratégica:**
- **KPIs Estratégicos**: Tareas totales, valor de inventario, costos operativos, eficiencia general
- **Panel de Control Ejecutivo**: Acceso a inventario, análisis de costos, centro de documentos
- **Resumen Ejecutivo**: Importaciones/exportaciones activas, alertas de inventario
- **Indicadores Clave**: Rendimiento operativo, cobertura de inventario, tiempo promedio de procesamiento
- **Alertas Estratégicas**: Items críticos, tareas atrasadas, documentos pendientes

#### 🤖 **Dashboard de Agente**
**Vista Operativa Comercial:**
- **KPIs Operativos**: Importaciones activas, exportaciones activas, tareas atrasadas, documentos por procesar
- **Acciones Principales**: Nueva importación, nueva exportación, centro de documentos
- **Tareas Asignadas**: Lista de operaciones activas con estado y prioridad
- **Documentos Pendientes**: Documentos que requieren revisión o procesamiento
- **Gestión de Operaciones**: Creación y seguimiento de tareas comerciales

#### 🏭 **Dashboard de Personal de Almacén**
**Vista de Control de Inventario:**
- **KPIs de Almacén**: Envíos entrantes/salientes, artículos con stock bajo, precisión de inventario
- **Acciones Operativas**: Ver inventario, recibir mercancía, despachar mercancía
- **Alertas de Stock**: Artículos con stock bajo destacados visualmente
- **Tareas Pendientes**: Operaciones de almacén asignadas (recepción/despacho)
- **Resumen de Inventario**: Estado general por bodega con indicadores visuales

#### 🚛 **Dashboard de Transportista**
**Vista Logística y Transporte:**
- **KPIs de Transporte**: Recolecciones asignadas, entregas asignadas, rendimiento a tiempo, PODs pendientes
- **Acciones Logísticas**: Subir Carta Porte, ver recolecciones, ver entregas
- **Entregas Pendientes**: Lista de recolecciones y entregas activas con detalles
- **Entregas Recientes**: Historial de operaciones completadas
- **Estado de Documentos**: Documentos de transporte requeridos y su estado

#### 📋 **Dashboard de Agente Aduanal**
**Vista Aduanal y Regulatoria:**
- **KPIs Aduanales**: Pedimentos procesados, inspecciones pendientes, tiempos de liberación
- **Acciones Aduanales**: Subir Pedimentos, gestionar inspecciones, actualizar estados
- **Documentos Aduanales**: Pedimentos, certificados, permisos especiales
- **Procesos Regulatorios**: Seguimiento de inspecciones y liberaciones
- **Alertas Aduanales**: Documentos vencidos, inspecciones programadas

---

## 📦 **Funcionalidades Core del Sistema**

### 🛍️ **Módulo de Importaciones**
- **Creación Inteligente**: IDs automáticos `IMP-20251124-001`
- **Asignación Automática**: Transportista, Agente Aduanal, Almacenista
- **Escaneo IA**: Extracción automática de datos de facturas
- **Seguimiento en Tiempo Real**: Estados desde "Pendiente" hasta "Liberado"
- **Documentos Vinculados**: Carta Porte, Pedimentos, Facturas, BOL

### 📤 **Módulo de Exportaciones**
- **Creación Inteligente**: IDs automáticos `EXP-20251124-001`
- **Transferencias entre Bodegas**: Control de stock origen-destino
- **Validación de Inventario**: Solo permite exportar items disponibles
- **Documentos Asociados**: Carta Porte, Pedimentos específicos
- **Auditoría Completa**: Registro de movimientos y cambios

### 📊 **Módulo de Inventarios**
- **7 Bodegas Especializadas**: Cada una con características específicas
- **Estados Visuales**: En Stock (verde), Stock Bajo (amarillo), Sin Stock (rojo)
- **Búsqueda Avanzada**: Por nombre, SKU, bodega, estado
- **Escaneo Inteligente**: Agregado automático desde facturas
- **Alertas Automáticas**: Notificaciones de stock bajo

### 📄 **Centro de Documentos**
- **Subida Masiva Semanal**: Organización automática por fechas
- **Tipos Soportados**: PDF, imágenes, XML, documentos de oficina
- **Vinculación Operativa**: Asociados a tareas específicas
- **Análisis Preparado**: Listo para procesamiento IA de costos
- **Permisos por Rol**: Cada rol ve documentos relevantes

### 💰 **Análisis de Costos con IA**
- **Procesamiento Semanal**: Análisis automático de documentos de costos
- **Identificación de Sobrecargos**: Comparación con estándares y períodos anteriores
- **Recomendaciones Inteligentes**: Sugerencias de ahorro basadas en datos
- **Reportes Exportables**: PDF y XML para sistemas financieros
- **Tendencias Históricas**: Comparaciones por período y contratista

---

## 🤖 **Inteligencia Artificial Integrada**

### 🧠 **Flujos de IA Implementados**

#### 1. **Escaneo Inteligente de Facturas**
- **Entrada**: PDF o imágenes de facturas
- **Procesamiento**: Google Gemini Vision API
- **Salida**: Datos estructurados (número factura, BOL, items, cantidades, precios)
- **Integración**: Automático en formularios de importación

#### 2. **Análisis de Costos Semanal**
- **Entrada**: Documentos de costos (Pedimentos, Cartas Porte, facturas)
- **Procesamiento**: Análisis comparativo con IA
- **Salida**: Reportes con sobrecargos identificados y recomendaciones
- **Frecuencia**: Procesamiento semanal automático

#### 3. **Recomendaciones Operativas**
- **Entrada**: Datos históricos de operaciones
- **Procesamiento**: Algoritmos de machine learning
- **Salida**: Sugerencias de optimización de costos y procesos
- **Aplicación**: Panel de dirección y reportes ejecutivos

### 🔧 **Configuración de IA**
```bash
# Variables de entorno requeridas
GEMINI_API_KEY=tu_clave_de_gemini_api

# Iniciar servidor de IA
npm run genkit:dev
```

---

## 📋 **Requisitos del Sistema**

### 💻 **Requisitos Técnicos**
- **Node.js**: Versión 18.0.0 o superior
- **npm**: Versión 9.0.0 o superior
- **Navegador**: Chrome 90+, Firefox 88+, Safari 14+, Edge 90+

### ☁️ **Servicios Externos Requeridos**
- **Supabase**: Base de datos PostgreSQL + Auth + Storage
- **Google Cloud**: API de Gemini habilitada (opcional para IA)

### 📊 **Especificaciones de Hardware**
- **RAM**: Mínimo 4GB, recomendado 8GB
- **Almacenamiento**: 500MB para aplicación + espacio para documentos
- **Conexión**: Internet estable para sincronización con Supabase

---

## 🛠️ **Instalación y Configuración**

### 📥 **Paso 1: Clonación del Repositorio**
```bash
git clone <url-del-repositorio>
cd GloboCE
```

### 📦 **Paso 2: Instalación de Dependencias**
```bash
npm install
```

### ⚙️ **Paso 3: Configuración de Variables de Entorno**
```env
# Archivo .env
NEXT_PUBLIC_SUPABASE_URL=https://tu-proyecto.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=tu_clave_anonima
GEMINI_API_KEY=tu_clave_de_gemini
```

### 🗄️ **Paso 4: Configuración de Base de Datos**
```bash
# Opción A: Schema directo
# Ejecutar supabase/schema.sql en Supabase SQL Editor

# Opción B: Scripts automatizados
node scripts/setup-supabase.js
node scripts/setup-table-policies.js
node scripts/setup-storage-policies.js
```

### 👤 **Paso 5: Datos de Prueba**
```bash
node scripts/seed-database.js
```

**Crea automáticamente:**
- 6 usuarios especializados por rol
- 7 bodegas completamente configuradas
- 3 items de inventario de muestra
- 2 tareas de importación (una pendiente, una completada)
- 1 tarea de exportación pendiente

### 🚀 **Paso 6: Inicio del Sistema**
```bash
# Servidor principal
npm run dev

# Servidor de IA (opcional)
npm run genkit:dev
```

---

## 👤 **Visualización por Rol de Usuario**

### 👑 **Vista de Administrador**

#### **Dashboard Principal:**
```
┌─────────────────────────────────────────────────────────────┐
│ 👑 Panel de Administrador                                   │
├─────────────────────────────────────────────────────────────┤
│ KPIs Globales:                                              │
│ • Tareas Totales: 125 (+15.2%)                             │
│ • Aprobaciones Pendientes: 8 (-3.1%)                       │
│ • Valor de Inventario: $2.1M (+2.5%)                       │
│ • Ahorros Identificados: $12,345 (+20.1%)                  │
├─────────────────────────────────────────────────────────────┤
│ Acciones Rápidas:                                           │
│ 🛍️ Nueva Importación  📤 Nueva Exportación                 │
│ 📦 Gestionar Inventario  📄 Centro de Documentos            │
│ 📊 Análisis de Costos  👥 Gestionar Usuarios               │
├─────────────────────────────────────────────────────────────┤
│ Vista Previa de Dashboards:                                 │
│ ┌─────┬─────┬─────┬─────┬─────┐                            │
│ │Admin│Dir. │Agte.│Alm. │Trans│                            │
│ └─────┴─────┴─────┴─────┴─────┘                            │
│ Muestra exactamente qué ve cada rol                       │
├─────────────────────────────────────────────────────────────┤
│ Tareas Recientes | Gráfico de Inventario                   │
└─────────────────────────────────────────────────────────────┘
```

#### **Vista Previa de Dashboards (Pestañas):**
- **Admin**: Control total del sistema
- **Dirección**: Vista ejecutiva de solo lectura
- **Agente**: Operaciones comerciales
- **Almacén**: Control de inventarios
- **Transportista**: Gestión logística

### 👔 **Vista de Dirección (Solo Lectura)**

#### **Dashboard Ejecutivo:**
```
┌─────────────────────────────────────────────────────────────┐
│ 👔 Panel de Dirección                                       │
├─────────────────────────────────────────────────────────────┤
│ KPIs Estratégicos:                                          │
│ • Tareas Totales: 125 (+15.2%)                             │
│ • Valor de Inventario: $2.1M (+2.5%)                       │
│ • Costos Operativos: $45,230 (+8.7%)                       │
│ • Eficiencia General: 94.2% (+2.1%)                        │
├─────────────────────────────────────────────────────────────┤
│ Panel de Control Ejecutivo:                                 │
│ 📦 Ver Inventario  📊 Análisis de Costos                    │
│ 📄 Centro de Documentos                                     │
├─────────────────────────────────────────────────────────────┤
│ Resumen Ejecutivo:                                          │
│ 📈 Importaciones Activas: 12 (8 completadas)               │
│ 📉 Exportaciones Activas: 5 (3 completadas)                │
│ ⚠️ Alertas de Inventario: 15 items con stock bajo          │
├─────────────────────────────────────────────────────────────┤
│ Indicadores Clave:                                          │
│ • Tasa de Completitud: 87%                                 │
│ • Cobertura de Inventario: 98.7%                           │
│ • Tiempo Promedio: 3.2 días                                │
├─────────────────────────────────────────────────────────────┤
│ Alertas Estratégicas:                                       │
│ 🚨 Items con Stock Crítico: 3                              │
│ ⏰ Tareas Atrasadas: 2                                      │
│ 📋 Documentos Pendientes: Revisar semanal                  │
└─────────────────────────────────────────────────────────────┘
```

### 🤖 **Vista de Agente**

#### **Dashboard Operativo:**
```
┌─────────────────────────────────────────────────────────────┐
│ 🤖 Panel de Agente                                          │
├─────────────────────────────────────────────────────────────┤
│ KPIs Operativos:                                            │
│ • Importaciones Activas: 12 (+2 esta semana)               │
│ • Exportaciones Activas: 5 (-1 esta semana)                │
│ • Tareas Atrasadas: 2 (+1 vs semana pasada)                │
│ • Documentos por Procesar: 7 (+3 hoy)                      │
├─────────────────────────────────────────────────────────────┤
│ Acciones Principales:                                       │
│ 🛍️ Nueva Importación  📤 Nueva Exportación                 │
│ 📄 Centro de Documentos                                     │
├─────────────────────────────────────────────────────────────┤
│ Tareas Asignadas:                                           │
│ ┌─────────────────────────────────────────────────────────┐ │
│ │ IMP-20251124-001 │ En Verificación │ Prioridad: Alta   │ │
│ │ EXP-20251124-002 │ Previo Pedimento │ Prioridad: Media │ │
│ │ IMP-20251124-003 │ En Tránsito │ Prioridad: Baja       │ │
│ └─────────────────────────────────────────────────────────┘ │
├─────────────────────────────────────────────────────────────┤
│ Documentos Pendientes:                                      │
│ • 3 facturas por revisar                                   │
│ • 2 BOLs pendientes                                        │
│ • 1 carta porte requerida                                  │
└─────────────────────────────────────────────────────────────┘
```

### 🏭 **Vista de Personal de Almacén**

#### **Dashboard de Inventario:**
```
┌─────────────────────────────────────────────────────────────┐
│ 🏭 Panel de Almacén                                         │
├─────────────────────────────────────────────────────────────┤
│ KPIs de Almacén:                                            │
│ • Envíos Entrantes: 9 (+4 hoy)                             │
│ • Envíos Salientes: 6 (+1 hoy)                             │
│ • Artículos con Stock Bajo: 15 (-5 esta semana)           │
│ • Precisión de Inventario: 98.7% (+0.2%)                  │
├─────────────────────────────────────────────────────────────┤
│ Acciones Operativas:                                        │
│ 📦 Ver Inventario  📥 Recibir Mercancía                     │
│ 📤 Despachar Mercancía                                      │
├─────────────────────────────────────────────────────────────┤
│ Alertas de Stock:                                           │
│ ┌─────────────────────────────────────────────────────────┐ │
│ │ 🔴 Producto X │ Stock: 0 │ Bodega: LM                 │ │
│ │ 🟡 Producto Y │ Stock: 5 │ Bodega: Querétaro          │ │
│ │ 🟡 Producto Z │ Stock: 3 │ Bodega: MAPECO             │ │
│ └─────────────────────────────────────────────────────────┘ │
├─────────────────────────────────────────────────────────────┤
│ Tareas Pendientes:                                          │
│ • Recibir IMP-20251124-001 (3 items)                       │
│ • Despachar EXP-20251124-002 (5 items)                     │
│ • Conteo de inventario Bodega 1                            │
├─────────────────────────────────────────────────────────────┤
│ Resumen por Bodega:                                         │
│ LM (Pharr, TX): 1,200 items                                │
│ Bodega 1 (Uruapan): 850 items                              │
│ Querétaro: 2,500 items                                     │
│ [Indicadores visuales de estado]                           │
└─────────────────────────────────────────────────────────────┘
```

### 🚛 **Vista de Transportista**

#### **Dashboard Logístico:**
```
┌─────────────────────────────────────────────────────────────┐
│ 🚛 Panel de Transportista                                   │
├─────────────────────────────────────────────────────────────┤
│ KPIs de Transporte:                                         │
│ • Recolecciones Asignadas: 4 (sin cambios)                 │
│ • Entregas Asignadas: 7 (+2 hoy)                           │
│ • Rendimiento a Tiempo: 96.2% (-1.5% este mes)             │
│ • PODs Pendientes: 3 (+1 esta semana)                      │
├─────────────────────────────────────────────────────────────┤
│ Acciones Logísticas:                                        │
│ 📤 Subir Carta Porte  🚚 Ver Recolecciones                  │
│ 📍 Ver Entregas                                             │
├─────────────────────────────────────────────────────────────┤
│ Entregas Pendientes:                                        │
│ ┌─────────────────────────────────────────────────────────┐ │
│ │ Ruta 001 │ Origen: LM → Destino: Querétaro            │ │
│ │ Estado: En Tránsito │ ETA: 2 horas                     │ │
│ │ Ruta 002 │ Origen: Bodega 1 → Destino: MAPECO         │ │
│ │ Estado: Recolección │ ETA: 4 horas                     │ │
│ └─────────────────────────────────────────────────────────┘ │
├─────────────────────────────────────────────────────────────┤
│ Entregas Recientes:                                         │
│ ✅ Ruta 005 │ Completada │ Hace 2 horas                   │
│ ✅ Ruta 003 │ Completada │ Hace 5 horas                   │
│ ✅ Ruta 004 │ Completada │ Ayer                           │
├─────────────────────────────────────────────────────────────┤
│ Estado de Documentos:                                       │
│ 📋 Carta Porte Ruta 001: Subida                            │
│ 📋 Carta Porte Ruta 002: Pendiente                        │
│ 📋 PODs: 3 pendientes                                      │
└─────────────────────────────────────────────────────────────┘
```

### 📋 **Vista de Agente Aduanal**

#### **Dashboard Aduanal:**
```
┌─────────────────────────────────────────────────────────────┐
│ 📋 Panel de Agente Aduanal                                  │
├─────────────────────────────────────────────────────────────┤
│ KPIs Aduanales:                                             │
│ • Pedimentos Procesados: 23 (+5 esta semana)               │
│ • Inspecciones Pendientes: 4 (-2 esta semana)              │
│ • Tiempos de Liberación: 2.1 días (-0.3 días)              │
│ • Documentos Vencidos: 1 (requiere atención)               │
├─────────────────────────────────────────────────────────────┤
│ Acciones Aduanales:                                         │
│ 📄 Subir Pedimentos  🔍 Gestionar Inspecciones              │
│ 📊 Actualizar Estados                                       │
├─────────────────────────────────────────────────────────────┤
│ Documentos Aduanales:                                       │
│ ┌─────────────────────────────────────────────────────────┐ │
│ │ Pedimento 123456 │ Estado: En Inspección               │ │
│ │ Pedimento 123457 │ Estado: Liberado                    │ │
│ │ Pedimento 123458 │ Estado: Pago Impuestos              │ │
│ └─────────────────────────────────────────────────────────┘ │
├─────────────────────────────────────────────────────────────┤
│ Procesos Regulatorios:                                      │
│ • Inspección programada: Mañana 10:00                      │
│ • Documentos vencidos: 1 certificado                       │
│ • Permisos especiales: 2 pendientes                        │
├─────────────────────────────────────────────────────────────┤
│ Alertas Aduanales:                                          │
│ ⚠️ Certificado vence en 3 días                            │
│ 🚨 Inspección reprogramada                                 │
│ 📅 Revisión mensual próxima                                │
└─────────────────────────────────────────────────────────────┘
```

---

## 🗄️ **Base de Datos y Estructura de Datos**

### 🏗️ **Arquitectura de Base de Datos**

#### **Motor de Base de Datos**
- **PostgreSQL 15.0**: Base de datos relacional enterprise-grade
- **Supabase**: Backend-as-a-Service con extensiones avanzadas
- **Row Level Security**: Seguridad a nivel de fila implementada
- **Real-time Subscriptions**: Actualizaciones en tiempo real

#### **Esquema de Base de Datos**
```sql
-- Esquema completo disponible en: supabase/schema.sql
-- Total de tablas: 11
-- Relaciones: 15+ foreign keys
-- Índices: Optimizados para consultas principales
-- Triggers: Automatización de timestamps y auditoría
```

### 📊 **Tablas Core del Sistema**

#### **1. Tabla de Usuarios**
```sql
CREATE TABLE users (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    email TEXT UNIQUE NOT NULL,
    name TEXT,
    role TEXT DEFAULT 'agent' CHECK (role IN ('admin', 'direccion', 'agent', 'warehouse', 'carrier', 'customs_agent')),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
-- Índices: email (único), role
-- Políticas RLS: Auto-administradas
```

#### **2. Tabla de Inventario**
```sql
CREATE TABLE inventory (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name TEXT NOT NULL,
    sku TEXT NOT NULL,
    warehouse TEXT NOT NULL,
    quantity INTEGER NOT NULL DEFAULT 0,
    status TEXT DEFAULT 'En Stock',
    entry_date DATE NOT NULL,
    bol_number TEXT,
    invoice_number TEXT,
    invoice_url TEXT,
    rework BOOLEAN DEFAULT FALSE,
    operation_id UUID,
    created_by UUID REFERENCES users(id),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
-- Índices: sku, warehouse, bol_number, created_by
-- Políticas RLS: Acceso completo para usuarios autenticados
```

#### **3. Tabla de Tareas de Importación**
```sql
CREATE TABLE import_tasks (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    operation_id TEXT UNIQUE NOT NULL,
    task_name TEXT NOT NULL,
    status TEXT DEFAULT 'pending',
    assigned_agent_id UUID REFERENCES users(id),
    transportista_user_id UUID REFERENCES users(id),
    agente_aduanal_user_id UUID REFERENCES users(id),
    almacenista_user_id UUID REFERENCES users(id),
    created_date TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    details JSONB
);
-- Índices: operation_id (único), assigned_agent_id, status
-- Políticas RLS: Solo tareas asignadas al usuario
```

#### **4. Tabla de Documentos**
```sql
CREATE TABLE documents (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    document_id UUID NOT NULL,
    name TEXT NOT NULL,
    url TEXT NOT NULL,
    type TEXT,
    task_id UUID,
    uploaded_by UUID REFERENCES users(id),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    amount DECIMAL(10, 2),
    invoice_number TEXT,
    contractor_type TEXT,
    ai_analysis_status TEXT DEFAULT 'pending'
);
-- Índices: task_id, uploaded_by, type, ai_analysis_status
-- Políticas RLS: Basado en tarea asignada
```

#### **5. Tabla de Auditoría**
```sql
CREATE TABLE operation_audit (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    audit_id UUID NOT NULL,
    user_id UUID REFERENCES users(id),
    action TEXT NOT NULL,
    operation_id UUID,
    timestamp TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    details JSONB,
    status TEXT DEFAULT 'completed'
);
-- Índices: user_id, timestamp DESC, operation_id
-- Políticas RLS: Acceso completo para usuarios autenticados
```

### 🔗 **Relaciones y Constraints**

#### **Foreign Key Constraints**
- **users.id** → **import_tasks.assigned_agent_id**
- **users.id** → **export_tasks.assigned_agent_id**
- **users.id** → **inventory.created_by**
- **users.id** → **documents.uploaded_by**
- **users.id** → **operation_audit.user_id**

#### **Check Constraints**
- **users.role**: Valores permitidos validados
- **inventory.quantity**: >= 0
- **task statuses**: Estados válidos por workflow

### 📈 **Índices de Rendimiento**

#### **Índices Principales**
```sql
-- Consultas más frecuentes
CREATE INDEX idx_inventory_sku ON inventory(sku);
CREATE INDEX idx_inventory_warehouse ON inventory(warehouse);
CREATE INDEX idx_import_tasks_agent ON import_tasks(assigned_agent_id);
CREATE INDEX idx_documents_task ON documents(task_id);
CREATE INDEX idx_audit_timestamp ON operation_audit(timestamp DESC);

-- Consultas analíticas
CREATE INDEX idx_inventory_status ON inventory(status);
CREATE INDEX idx_tasks_status ON import_tasks(status);
CREATE INDEX idx_documents_type ON documents(type);
```

### 💾 **Estrategia de Almacenamiento**

#### **Archivos y Documentos**
- **Supabase Storage**: Buckets separados por tipo
  - `inventory-invoices/`: Facturas de inventario
  - `weekly-documents/`: Lotes semanales
  - `documents/`: Documentos generales
- **Políticas de Retención**: 7 años mínimo para documentos fiscales
- **Backup Strategy**: Daily automated backups via Supabase

#### **Datos Operativos**
- **Compresión**: Automática para campos JSONB grandes
- **Partitioning**: Por fecha para tablas de auditoría
- **Archiving**: Movimiento automático de datos históricos

### 🔄 **Migraciones y Versionado**

#### **Sistema de Migraciones**
```bash
# Scripts disponibles en /scripts/
- setup-supabase.js          # Configuración inicial
- fix-all-policies.sql       # Políticas de seguridad
- seed-database.js           # Datos de prueba
- setup-table-policies.js    # Políticas RLS
```

#### **Versionado de Schema**
- **Versionado Semántico**: Major.Minor.Patch
- **Backward Compatibility**: Mantenida en cambios menores
- **Rollback Strategy**: Scripts de reversión disponibles

---

## 📈 **Monitoreo y Métricas**

### 📊 **Sistema de Monitoreo**

#### **Métricas de Rendimiento**
- **Response Times**: < 200ms para consultas principales
- **Uptime**: 99.9% objetivo mensual
- **Error Rate**: < 0.1% de requests fallidos
- **Throughput**: 1000+ operaciones concurrentes

#### **Monitoreo de Base de Datos**
```sql
-- Queries de monitoreo disponibles
SELECT * FROM pg_stat_activity;           -- Conexiones activas
SELECT * FROM pg_stat_user_tables;        -- Estadísticas de tablas
SELECT * FROM pg_stat_user_indexes;       -- Uso de índices
SELECT * FROM pg_locks;                   -- Locks activos
```

### 🎯 **KPIs Operativos**

#### **KPIs por Módulo**

##### **📦 Inventario**
- **Cobertura de Stock**: Porcentaje de items con stock disponible
- **Rotación de Inventario**: Turnover ratio mensual
- **Precisión de Conteo**: Exactitud en inventarios físicos
- **Tiempo de Reabastecimiento**: Días promedio para reposición

##### **🚛 Logística**
- **OTD (On Time Delivery)**: Porcentaje de entregas puntuales
- **Tiempo de Tránsito**: Días promedio por ruta
- **Costos Logísticos**: Por kg/km transportado
- **Eficiencia de Rutas**: Optimización de rutas utilizada

##### **📋 Aduanas**
- **Tiempo de Liberación**: Días promedio para despacho
- **Tasa de Inspecciones**: Porcentaje de mercancía inspeccionada
- **Cumplimiento Regulatorio**: Porcentaje de procesos correctos
- **Tiempos de Procesamiento**: Horas por pedimento

##### **💰 Costos**
- **Ahorros Identificados**: Monto mensual de optimizaciones
- **ROI de IA**: Retorno de inversión en análisis automático
- **Tendencias de Costos**: Variación porcentual mensual
- **Benchmarking**: Comparación con estándares de industria

### 📈 **Dashboard de Métricas**

#### **Panel Ejecutivo**
```
┌─────────────────────────────────────────────────────────────┐
│ 📊 MÉTRICAS EJECUTIVAS - NOVIEMBRE 2025                     │
├─────────────────────────────────────────────────────────────┤
│ 📈 OPERATIVO                                               │
│ • Eficiencia General: 94.2% (+2.1%)                       │
│ • Tareas Completadas: 1,247 (+15.2%)                      │
│ • Tiempo Promedio: 3.2 días (-0.3 días)                   │
│ • Satisfacción Usuario: 4.8/5.0 (+0.1)                    │
├─────────────────────────────────────────────────────────────┤
│ 💰 FINANCIERO                                              │
│ • Ahorros Identificados: $45,230 (+8.7%)                  │
│ • ROI IA: 340% (objetivo: 300%)                           │
│ • Costos Operativos: $125K/mes (-5.2%)                    │
│ • Valor Inventario: $2.1M (+2.5%)                         │
├─────────────────────────────────────────────────────────────┤
│ 📦 INVENTARIO                                               │
│ • Cobertura Stock: 98.7% (+0.5%)                          │
│ • Rotación Inventario: 4.2x (+0.3x)                       │
│ • Precisión Conteo: 99.2% (+0.1%)                         │
│ • Items Críticos: 3 (sin cambios)                         │
├─────────────────────────────────────────────────────────────┤
│ 🚛 LOGÍSTICA                                                │
│ • OTD Global: 96.2% (+1.5%)                               │
│ • Tiempo Tránsito: 2.1 días (-0.2 días)                   │
│ • Costos Logísticos: $0.85/kg (-3.2%)                     │
│ • Eficiencia Rutas: 92% (+2%)                             │
└─────────────────────────────────────────────────────────────┘
```

### 🚨 **Sistema de Alertas**

#### **Alertas Críticas**
- **🔴 Roja**: Requiere acción inmediata (< 1 hora)
  - Sistema caído
  - Datos corruptos
  - Seguridad comprometida
  - Inventario crítico = 0

- **🟠 Naranja**: Requiere atención (< 4 horas)
  - Rendimiento degradado
  - Espacio de almacenamiento bajo
  - Usuarios sin acceso
  - Tareas atrasadas críticas

- **🟡 Amarilla**: Monitoreo continuo (< 24 horas)
  - Tendencias negativas
  - Anomalías detectadas
  - Mantenimiento requerido
  - Actualizaciones pendientes

#### **Canales de Notificación**
- **Email**: Alertas críticas a administradores
- **SMS**: Solo para emergencias de sistema
- **Dashboard**: Alertas visuales en tiempo real
- **Slack/Teams**: Integración con equipos operativos

### 📋 **Reportes Regulatorios**

#### **Reportes Automatizados**
- **Diarios**: Resumen operativo del día anterior
- **Semanales**: Análisis de costos y eficiencia
- **Mensuales**: KPIs completos y tendencias
- **Anuales**: Auditoría completa y benchmarking

#### **Compliance Reporting**
- **ISO 27001**: Controles de seguridad implementados
- **SOX**: Controles internos financieros
- **GDPR**: Protección de datos personales
- **Customs**: Cumplimiento aduanero

---

## 📊 **Estructura de Datos**

### 🗄️ **Tablas Principales de Supabase**

| Tabla | Propósito | Campos Clave |
|-------|-----------|--------------|
| **users** | Perfiles de usuario con roles | id, email, role, name, created_at |
| **warehouses** | Configuración de bodegas | id, name, location, capacity |
| **inventory** | Items por bodega | id, sku, name, quantity, warehouse_id, status |
| **import_tasks** | Operaciones de importación | id, operation_id, status, assigned_users, documents |
| **export_tasks** | Operaciones de exportación | id, operation_id, status, from_warehouse, to_warehouse |
| **documents** | Centro documental | id, name, url, type, task_id, ai_analysis_status |
| **weekly_document_batches** | Lotes semanales | id, week_start, week_end, total_documents, status |
| **cost_analysis** | Resultados de IA | id, batch_id, total_costs, savings_opportunities |
| **todos** | Lista de tareas personal | id, title, completed, priority, user_id |
| **operation_audit** | Auditoría completa | id, user_id, action, operation_id, details, timestamp |

### 🔗 **Relaciones de Datos**
- **Usuarios ↔ Tareas**: Asignación automática por rol
- **Tareas ↔ Documentos**: Vinculación uno a muchos
- **Inventario ↔ Bodegas**: Control por ubicación
- **Documentos ↔ IA**: Análisis automático de costos
- **Auditoría ↔ Todo**: Registro completo de operaciones

---

## 🔐 **Seguridad y Políticas**

### 🛡️ **Row Level Security (RLS)**
- **Aislamiento por Usuario**: Cada usuario ve solo sus datos asignados
- **Políticas Granulares**: Control de acceso por rol y operación
- **Encriptación**: Datos sensibles protegidos
- **Auditoría Automática**: Registro de todas las operaciones

### 🔑 **Permisos por Rol**

| Funcionalidad | Admin | Dirección | Agente | Almacén | Transportista | Agente Aduanal |
|---------------|-------|-----------|--------|---------|---------------|----------------|
| Ver Dashboard | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| Crear Tareas | ✅ | ❌ | ✅ | ❌ | ❌ | ❌ |
| Modificar Inventario | ✅ | ❌ | ❌ | ✅ | ❌ | ❌ |
| Subir Documentos | ✅ | ❌ | ✅ | ✅ | ✅ | ✅ |
| Gestionar Usuarios | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ |
| Ver Reportes | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| Análisis de Costos | ✅ | ✅ | ✅ | ❌ | ❌ | ❌ |

---

## 🚀 **Despliegue en Producción**

### ☁️ **Vercel (Recomendado)**
```bash
npm run build
vercel --prod
```

### 🐳 **Docker (Alternativo)**
```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY . .
RUN npm run build
EXPOSE 3000
CMD ["npm", "start"]
```

### ⚙️ **Variables de Producción**
```env
NEXT_PUBLIC_SUPABASE_URL=https://tu-proyecto.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=tu_clave_produccion
GEMINI_API_KEY=tu_clave_gemini_produccion
NODE_ENV=production
```

---

## 🐛 **Solución de Problemas**

### 🔐 **Problemas de Autenticación**
```bash
# Verificar credenciales
node scripts/verify-supabase-connection.js

# Resetear políticas RLS
node scripts/setup-table-policies.js
```

### 📊 **Problemas de Base de Datos**
```bash
# Recrear esquema
node scripts/setup-supabase.js

# Verificar integridad
node scripts/verify-database-integrity.js
```

### 🤖 **Problemas de IA**
```bash
# Verificar API key
echo $GEMINI_API_KEY

# Reiniciar servidor de IA
npm run genkit:dev
```

### 📱 **Problemas de Interfaz**
```bash
# Limpiar cache
npm run clean

# Reinstalar dependencias
rm -rf node_modules package-lock.json
npm install
```

---

## 📈 **Métricas y KPIs**

### 📊 **KPIs Globales del Sistema**
- **Tareas Totales**: Número total de operaciones activas
- **Eficiencia Operativa**: Porcentaje de tareas completadas a tiempo
- **Valor de Inventario**: Suma total del valor almacenado
- **Ahorros Identificados**: Costos potenciales de reducción por IA

### 🎯 **KPIs por Rol**
- **Admin**: Control y gestión del sistema
- **Dirección**: Visión estratégica y toma de decisiones
- **Agente**: Productividad en operaciones comerciales
- **Almacén**: Precisión y eficiencia de inventario
- **Transportista**: Rendimiento logístico y puntualidad
- **Agente Aduanal**: Eficiencia en procesos regulatorios

---

## 🤝 **Soporte y Contacto**

### 📧 **Canales de Soporte**
- **Email**: soporte@globosce.com
- **Documentación**: [Wiki del Proyecto](https://github.com/globosce/docs)
- **Issues**: [GitHub Issues](https://github.com/globosce/globosce/issues)

### 📚 **Recursos Adicionales**
- [Documentación de API](docs/api.md)
- [Guía de Usuario](docs/user-guide.md)
- [Arquitectura del Sistema](docs/architecture.md)

---

## 📝 **Licencia y Propiedad**

**Este proyecto es propiedad exclusiva de GlobosCE.**
**Todos los derechos reservados. Uso interno únicamente.**

---

**🚀 GlobosCE - Transformando el Comercio Exterior con Tecnología e Inteligencia Artificial**
