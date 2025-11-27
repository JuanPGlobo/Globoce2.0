# 🔐 Credenciales de Acceso - GlobosCE

## 📝 Información General

El sistema GlobosCE utiliza **Auth.js (NextAuth v5)** con autenticación por credenciales (email/password).

### 🔑 Password por Defecto

**IMPORTANTE**: Todos los usuarios comparten la misma contraseña inicial:

```
Password: password123
```

⚠️ **Recomendación**: Los usuarios deben cambiar su contraseña después del primer login.

---

## 👥 Usuarios Disponibles

### 🔴 Administrador

```
Email:    admin@globoce.com
Password: password123
Rol:      admin
Nombre:   Administrador
```

**Permisos**: Acceso total al sistema

---

### 🔵 Agentes de Aduanas

#### Agente 1
```
Email:    ana.torres@globoce.com
Password: password123
Rol:      agente
Nombre:   Ana Torres
```

#### Agente 2
```
Email:    carlos.ruiz@globoce.com
Password: password123
Rol:      agente
Nombre:   Carlos Ruiz
```

**Permisos**: Gestión de tareas de importación/exportación

---

### 🟢 Supervisores de Bodega

#### LM - Pharr, Texas
```
Email:    supervisor.lm@globoce.com
Password: password123
Rol:      bodega
Nombre:   Supervisor LM
Bodega:   LM (Pharr, Texas)
```

#### Perú
```
Email:    supervisor.peru@globoce.com
Password: password123
Rol:      bodega
Nombre:   Supervisor Perú
Bodega:   Perú (Lima, Perú)
```

#### Colombia
```
Email:    supervisor.colombia@globoce.com
Password: password123
Rol:      bodega
Nombre:   Supervisor Colombia
Bodega:   Colombia (Bogotá, Colombia)
```

#### Bodega 1 - Uruapan
```
Email:    supervisor.bodega1@globoce.com
Password: password123
Rol:      bodega
Nombre:   Supervisor Bodega 1
Bodega:   Bodega 1 (Uruapan, Michoacán)
```

#### Mapeco - Uruapan
```
Email:    supervisor.mapeco@globoce.com
Password: password123
Rol:      bodega
Nombre:   Supervisor Mapeco
Bodega:   Mapeco (Uruapan, Michoacán)
```

#### Ciudad Guzmán
```
Email:    supervisor.guzman@globoce.com
Password: password123
Rol:      bodega
Nombre:   Supervisor Cd. Guzmán
Bodega:   Cd. Guzmán (Cd. Guzmán, Jalisco)
```

#### Querétaro
```
Email:    supervisor.queretaro@globoce.com
Password: password123
Rol:      bodega
Nombre:   Supervisor Querétaro
Bodega:   Querétaro (Querétaro, Querétaro)
```

**Permisos**: Gestión de inventario en sus bodegas asignadas

---

### 🟡 Transportista

```
Email:    maria.gonzalez@globoce.com
Password: password123
Rol:      transportista
Nombre:   María González
```

**Permisos**: Consulta de envíos y seguimiento

---

## 🚀 Cómo Usar las Credenciales

### 1. Acceder al Sistema

```
URL: http://localhost:9002/login
```

### 2. Iniciar Sesión

1. Ingresa el **email** del usuario que deseas usar
2. Ingresa la **password**: `password123`
3. Click en "Iniciar Sesión"

### 3. Roles y Permisos

| Rol | Dashboard | Tareas | Inventario | Admin | Reportes |
|-----|-----------|--------|------------|-------|----------|
| **admin** | ✅ | ✅ | ✅ | ✅ | ✅ |
| **agente** | ✅ | ✅ | ✅ | ❌ | ✅ |
| **bodega** | ✅ | ⚠️ Consulta | ✅ | ❌ | ⚠️ Parcial |
| **transportista** | ✅ | ⚠️ Consulta | ❌ | ❌ | ❌ |

---

## 🔧 Setup Inicial

### Si no se ejecutó el seed:

```bash
# 1. Ejecutar seed para crear usuarios
npm run db:seed

# 2. Hashear passwords de usuarios
node scripts/hash-user-passwords.js
```

### Para crear un nuevo usuario manualmente:

```typescript
// En Prisma Studio o por código
await prisma.user.create({
  data: {
    name: "Nuevo Usuario",
    email: "nuevo@globoce.com",
    password: await bcrypt.hash("password123", 10),
    role: "agente", // admin | agente | bodega | transportista
    status: "Activo"
  }
});
```

---

## 🔐 Seguridad

### Implementaciones Actuales

- ✅ **Hashing**: Passwords hasheadas con bcrypt (10 rounds)
- ✅ **JWT**: Sesiones con tokens JWT
- ✅ **Middleware**: Protección de rutas automática
- ✅ **Validación**: Estado de usuario (Activo/Inactivo)
- ✅ **CSRF**: Protección contra CSRF (NextAuth)
- ✅ **Type Safety**: TypeScript en todo el sistema

### Cambiar Password de Usuario

Actualmente no hay UI para cambio de password. Se puede hacer vía Prisma Studio:

```bash
npx prisma studio
```

O programáticamente:

```typescript
import bcrypt from 'bcryptjs';

const hashedPassword = await bcrypt.hash("nueva_password", 10);
await prisma.user.update({
  where: { email: "usuario@globoce.com" },
  data: { password: hashedPassword }
});
```

---

## 📊 Testing por Rol

### Como Administrador
```
Email: admin@globoce.com
Password: password123
```
**Puedes probar**:
- ✅ Crear/editar usuarios
- ✅ Gestionar transportistas
- ✅ Gestionar agentes aduanales
- ✅ Ver/editar todas las tareas
- ✅ Acceso completo a inventario
- ✅ Todos los reportes

### Como Agente
```
Email: ana.torres@globoce.com
Password: password123
```
**Puedes probar**:
- ✅ Crear tareas de importación
- ✅ Cambiar estados de tareas
- ✅ Gestionar inventario
- ✅ Escanear facturas con IA
- ✅ Generar reportes

### Como Supervisor de Bodega
```
Email: supervisor.lm@globoce.com
Password: password123
```
**Puedes probar**:
- ✅ Ver tareas asignadas a tu bodega
- ✅ Gestionar inventario de tu bodega
- ✅ Escanear facturas con IA
- ✅ Actualizar stock

### Como Transportista
```
Email: maria.gonzalez@globoce.com
Password: password123
```
**Puedes probar**:
- ✅ Ver envíos asignados
- ✅ Consultar estados de tareas
- ⚠️ Sin acceso a edición

---

## 🆘 Solución de Problemas

### "Usuario no encontrado"
- Verifica que ejecutaste `npm run db:seed`
- Verifica que el email esté escrito correctamente

### "Contraseña incorrecta"
- La password es: `password123` (sin espacios)
- Verifica que ejecutaste `node scripts/hash-user-passwords.js`

### "Usuario inactivo"
- Verifica el campo `status` en la base de datos
- Debe ser "Activo" (con A mayúscula)

### Resetear Passwords
```bash
# Ejecutar el script de hashing nuevamente
node scripts/hash-user-passwords.js
```

---

## 🔄 Flujo de Autenticación

```
1. Usuario → /login
2. Ingresa email + password
3. NextAuth valida credenciales
4. bcrypt compara hash
5. Verifica status = "Activo"
6. Genera JWT token
7. Establece sesión
8. Redirige a /dashboard
```

---

## 📱 Login UI

La página de login incluye:
- ✅ Campo de email
- ✅ Campo de password (oculto)
- ✅ Botón "Iniciar Sesión"
- ✅ Mensajes de error descriptivos
- ✅ Loading state
- ✅ Redirección automática después de login

**URL**: `http://localhost:9002/login`

---

## 🎯 Recomendaciones de Producción

### Alta Prioridad
- [ ] Implementar cambio de password por usuario
- [ ] Implementar recuperación de password
- [ ] Agregar 2FA (autenticación de dos factores)
- [ ] Políticas de contraseñas complejas
- [ ] Expiración de sesiones
- [ ] Logs de intentos de login

### Media Prioridad
- [ ] OAuth providers (Google, Microsoft)
- [ ] Rate limiting en login endpoint
- [ ] Bloqueo temporal después de X intentos fallidos
- [ ] Notificaciones de login desde nuevos dispositivos
- [ ] Historial de sesiones activas

---

## 📞 Soporte

Si tienes problemas con las credenciales:
1. Verifica que el servidor esté corriendo
2. Revisa la consola del navegador (F12)
3. Verifica los logs del servidor
4. Ejecuta `npm run db:seed` nuevamente si es necesario

---

**Última Actualización**: 14 de Enero, 2025
**Sistema**: GlobosCE v2.0.0
**Auth**: Auth.js (NextAuth v5)
