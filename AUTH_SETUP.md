# Guía de Autenticación - Auth.js (Next-Auth v5)

Este documento describe la implementación de autenticación segura usando Auth.js (Next-Auth v5) con PrismaAdapter.

## 📋 Resumen de Cambios

Se ha implementado un sistema de autenticación completo que reemplaza el uso de `localStorage` por una solución segura basada en sesiones JWT con Auth.js.

## 🔧 Componentes Implementados

### 1. **Configuración de Auth.js** (`src/lib/auth.ts`)
- Configuración de PrismaAdapter para integración con Prisma
- Proveedor de credenciales (email/password)
- Callbacks personalizados para incluir `role` y `status` en la sesión
- Validación de contraseñas con bcrypt
- Verificación de usuarios activos

### 2. **API Route Handler** (`src/app/api/auth/[...nextauth]/route.ts`)
- Exporta los handlers GET y POST de Auth.js
- Maneja todas las operaciones de autenticación

### 3. **Middleware de Protección** (`middleware.ts`)
- Protección de rutas a nivel de servidor
- Redirección automática a `/login` para usuarios no autenticados
- Redirección a `/dashboard` para usuarios autenticados que intenten acceder a `/login`

### 4. **AuthGuard Component** (`src/components/auth-guard.tsx`)
- Componente de protección a nivel de cliente
- Verifica el estado de sesión mediante API
- Muestra indicador de carga durante verificación

### 5. **Login Page Actualizada** (`src/app/login/page.tsx`)
- Usa `signIn` de next-auth/react
- Manejo de errores mejorado
- Sin uso de localStorage

### 6. **Modelos de Prisma Actualizados** (`prisma/schema.prisma`)
- Modelo `User` extendido con campos para Auth.js
- Modelos `Account`, `Session`, y `VerificationToken` agregados
- Campo `password` hasheado en User

## 🔐 Seguridad

### Contraseñas Hasheadas
Todas las contraseñas se almacenan hasheadas usando bcrypt con un salt factor de 10.

### Variables de Entorno
Se agregó `AUTH_SECRET` al archivo `.env`:
```env
AUTH_SECRET="your-super-secret-auth-secret-key-here-change-in-production"
```

**⚠️ IMPORTANTE**: En producción, genera un secret seguro:
```bash
openssl rand -base64 32
```

## 👥 Usuarios Existentes

Se ejecutó un script para hashear las contraseñas de todos los usuarios existentes:

**Contraseña temporal para todos los usuarios**: `password123`

### Lista de Usuarios:
1. juanpablo@el-globo.net
2. admin@globoce.com
3. ana.torres@globoce.com
4. carlos.ruiz@globoce.com
5. maria.gonzalez@globoce.com
6. supervisor.lm@globoce.com
7. supervisor.peru@globoce.com
8. supervisor.colombia@globoce.com
9. supervisor.bodega1@globoce.com
10. supervisor.mapeco@globoce.com
11. supervisor.guzman@globoce.com
12. supervisor.queretaro@globoce.com
13. roberto.sanchez@globoce.com
14. patricia.morales@globoce.com
15. jorge.ramirez@globoce.com

**⚠️ ACCIÓN REQUERIDA**: Los usuarios deben cambiar su contraseña después del primer inicio de sesión.

## 📝 Uso

### Iniciar Sesión
```typescript
import { signIn } from "next-auth/react";

await signIn("credentials", {
  email: "usuario@ejemplo.com",
  password: "password",
  redirect: false,
});
```

### Cerrar Sesión
```typescript
import { signOut } from "next-auth/react";

await signOut({ callbackUrl: "/login" });
```

### Obtener Sesión en Componente Cliente
```typescript
"use client";
import { useSession } from "next-auth/react";

export function MyComponent() {
  const { data: session, status } = useSession();
  
  if (status === "loading") return <div>Cargando...</div>;
  if (!session) return <div>No autenticado</div>;
  
  return <div>Hola, {session.user.name}</div>;
}
```

### Obtener Sesión en Server Component
```typescript
import { auth } from "@/lib/auth";

export default async function ServerComponent() {
  const session = await auth();
  
  if (!session) {
    return <div>No autenticado</div>;
  }
  
  return <div>Hola, {session.user.name}</div>;
}
```

### Acceder al Role del Usuario
```typescript
const session = await auth();
console.log(session?.user.role); // admin, agente, bodega, transportista
```

## 🛠️ Scripts Útiles

### Hashear Contraseñas de Usuarios Existentes
```bash
node scripts/hash-user-passwords.js
```

Este script:
- Busca todos los usuarios en la base de datos
- Hashea las contraseñas que no estén hasheadas
- Salta usuarios que ya tienen contraseñas hasheadas
- Usa la contraseña por defecto: `password123`

## 🔄 Migraciones

Se creó una migración de Prisma para agregar los modelos de Auth.js:
```bash
npx prisma migrate dev --name add_nextauth_models
```

## 🚀 Próximos Pasos

1. **Cambiar AUTH_SECRET en Producción**
   - Generar un secret seguro
   - Actualizar en variables de entorno de producción

2. **Implementar Cambio de Contraseña**
   - Crear endpoint para cambio de contraseña
   - Agregar UI para que usuarios cambien su contraseña

3. **Implementar Recuperación de Contraseña**
   - Agregar funcionalidad de "olvidé mi contraseña"
   - Configurar envío de emails

4. **Opcional: Agregar Más Proveedores**
   - Google OAuth
   - Microsoft Azure AD
   - Otros proveedores OIDC

## 📚 Referencias

- [Auth.js Documentation](https://authjs.dev/)
- [Next-Auth v5 Beta](https://authjs.dev/getting-started/migrating-to-v5)
- [PrismaAdapter](https://authjs.dev/reference/adapter/prisma)
- [Bcrypt](https://www.npmjs.com/package/bcryptjs)

## ⚠️ Notas Importantes

1. **localStorage ya no se usa**: Toda la autenticación ahora se maneja mediante sesiones JWT seguras.
2. **Middleware protege rutas**: Las rutas en `(app)` están protegidas automáticamente.
3. **Contraseñas siempre hasheadas**: Nunca se almacenan contraseñas en texto plano.
4. **Sesiones JWT**: Las sesiones se manejan mediante tokens JWT firmados.
5. **HTTPS en producción**: Asegúrate de usar HTTPS en producción para proteger las credenciales.

## 🐛 Troubleshooting

### Error: "AUTH_SECRET not defined"
Asegúrate de que `.env` contenga:
```env
AUTH_SECRET="tu-secret-aqui"
```

### Error: "Usuario no encontrado" o "Contraseña incorrecta"
Verifica que:
1. El usuario existe en la base de datos
2. La contraseña está hasheada (ejecuta `hash-user-passwords.js`)
3. Estás usando la contraseña correcta (`password123` por defecto)

### Error: Redirección infinita
Verifica que:
1. El middleware está configurado correctamente
2. La ruta `/login` está excluida del matcher del middleware
3. No hay conflictos con AuthGuard y middleware

## ✅ Checklist de Implementación

- [x] Instalar dependencias (next-auth, @auth/prisma-adapter, bcryptjs)
- [x] Actualizar schema de Prisma con modelos de Auth.js
- [x] Crear migración de base de datos
- [x] Crear archivo de configuración de Auth.js
- [x] Crear API route handler
- [x] Actualizar AuthGuard component
- [x] Actualizar login page
- [x] Agregar middleware de protección
- [x] Agregar AUTH_SECRET a .env
- [x] Hashear contraseñas de usuarios existentes
- [ ] Cambiar AUTH_SECRET en producción
- [ ] Implementar cambio de contraseña
- [ ] Notificar a usuarios sobre contraseña temporal
