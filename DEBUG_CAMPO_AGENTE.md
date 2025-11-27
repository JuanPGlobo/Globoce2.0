# 🔍 DEBUG: Campo "Agente" en Tareas de Importación

## ✅ CAMBIOS IMPLEMENTADOS

### 1. Endpoint `/api/users` Creado
**Archivo:** `src/app/api/users/route.ts`
- ✅ Devuelve lista de usuarios con id, name, email, role
- ✅ Ordenado por nombre

### 2. Modal Actualizado
**Archivo:** `src/app/(app)/tasks/components/import-task-detail-modal.tsx`
- ✅ Carga usuarios desde `/api/users`
- ✅ Selector "Agente Responsable (Usuario)" agregado
- ✅ Handler `assignedAgentId` implementado
- ✅ Actualiza estado local correctamente

### 3. Backend PATCH
**Archivo:** `src/app/api/import-tasks/[id]/route.ts`
- ✅ Incluye `assignedAgent` en oldTask
- ✅ `assignedAgentId` en fieldLabels
- ✅ Lógica para mostrar nombre en trazabilidad
- ✅ Devuelve `assignedAgent` completo

### 4. Tabla
**Archivo:** `src/app/(app)/tasks/components/import-tasks-table.tsx`
- ✅ Columna renderiza `task.assignedAgent?.name`
- ✅ Callback usa operador `in`

### 5. Endpoint GET
**Archivo:** `src/app/api/import-tasks/route.ts`
- ✅ Ya incluye `assignedAgent` completo

---

## 🧪 PASOS PARA VERIFICAR

### Paso 1: Verificar que el endpoint `/api/users` funciona

Abre en tu navegador:
```
http://localhost:9002/api/users
```

**Debería devolver:**
```json
[
  {
    "id": "...",
    "name": "Admin User",
    "email": "admin@globoce.com",
    "role": "admin"
  },
  ...
]
```

### Paso 2: Abrir DevTools de Chrome

1. Abre http://localhost:9002/tasks
2. Presiona `F12` para abrir DevTools
3. Ve a la pestaña **Console**
4. Ve a la pestaña **Network**

### Paso 3: Abrir una tarea y verificar Network

1. Haz clic en cualquier tarea para abrir el modal
2. En la pestaña **Network**, busca:
   - ✅ Petición a `/api/users` - debe devolver array de usuarios
   - ✅ Petición a `/api/import-tasks/[id]` - debe incluir `assignedAgent`

### Paso 4: Verificar la Console

En la **Console** busca:
- ❌ Errores relacionados con `users`
- ❌ Errores de "Cannot read property 'name' of undefined"
- ❌ Warnings sobre componentes

### Paso 5: Verificar el selector en el modal

En el modal abierto:
1. Busca el campo **"Agente Responsable (Usuario)"**
2. Haz clic en el selector
3. ¿Se muestran los usuarios?
4. Selecciona un usuario
5. Haz clic en "Guardar Cambios"

### Paso 6: Verificar la respuesta del PATCH

En **DevTools > Network**:
1. Busca la petición `PATCH` a `/api/import-tasks/[id]`
2. Ve a la pestaña **Response**
3. Verifica que la respuesta incluye:
```json
{
  "id": "...",
  "assignedAgent": {
    "id": "...",
    "name": "Nombre del Usuario"
  },
  ...
}
```

### Paso 7: Verificar la tabla

Después de guardar:
1. La tabla debería actualizarse automáticamente
2. La columna "Agente" debería mostrar el nombre del usuario
3. Si muestra "Sin asignar", es un problema de sincronización

---

## 🐛 POSIBLES PROBLEMAS

### Problema 1: `/api/users` devuelve error 401
**Causa:** Sesión no autenticada
**Solución:** El endpoint requiere autenticación. Verifica que estés logueado.

### Problema 2: El selector no muestra usuarios
**Causa:** `users` es undefined o la petición falló
**Solución:** 
```typescript
// En import-task-detail-modal.tsx línea ~100
console.log('Users loaded:', users);
```

### Problema 3: La tabla no se actualiza
**Causa:** El callback `onUpdate` no se está ejecutando
**Solución:**
```typescript
// En import-task-detail-modal.tsx después de PATCH
console.log('Update response:', updatedTask);
console.log('Has assignedAgent?', 'assignedAgent' in updatedTask);
```

### Problema 4: assignedAgent es null después de guardar
**Causa:** El backend no está devolviendo assignedAgent
**Solución:** Verifica que el PATCH incluye:
```typescript
include: {
  assignedAgent: {
    select: { id: true, name: true }
  }
}
```

---

## 📝 AGREGAR LOGS TEMPORALES

### En el Modal (`import-task-detail-modal.tsx`)

Después de la línea que carga usuarios (~línea 100):
```typescript
useEffect(() => {
  const loadUsers = async () => {
    try {
      const usersRes = await fetch('/api/users');
      console.log('🔵 Users response status:', usersRes.status);
      
      if (usersRes.ok) {
        const usersData = await usersRes.json();
        console.log('🔵 Users loaded:', usersData);
        setUsers(usersData || []);
      } else {
        console.error('❌ Error loading users:', await usersRes.text());
      }
    } catch (error) {
      console.error('❌ Exception loading users:', error);
    }
  };
  loadUsers();
}, []);
```

En el handler de `assignedAgentId` (~línea 250):
```typescript
else if (field === 'assignedAgentId') {
  const actualValue = value === 'none' ? null : value;
  console.log('🟢 Setting assignedAgentId:', actualValue);
  
  const user = users.find(u => u.id === actualValue);
  console.log('🟢 Found user:', user);
  
  setTask(prev => ({
    ...prev!,
    assignedAgentId: actualValue,
    assignedAgent: user ? { id: user.id, name: user.name } : null
  }));
}
```

Después del PATCH (~línea 400):
```typescript
const response = await fetch(`/api/import-tasks/${taskId}`, {
  method: 'PATCH',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify(updates),
});

const updatedTask = await response.json();
console.log('🟡 PATCH response:', updatedTask);
console.log('🟡 Has assignedAgent?', 'assignedAgent' in updatedTask);
console.log('🟡 assignedAgent value:', updatedTask.assignedAgent);

if (onUpdate) {
  console.log('🟡 Calling onUpdate callback');
  onUpdate(taskId, updatedTask);
}
```

### En la Tabla (`import-tasks-table.tsx`)

En el callback onUpdate (línea donde está el setTasks):
```typescript
const onUpdate = (taskId: string, updatedTask: any) => {
  console.log('🔴 Table onUpdate called');
  console.log('🔴 Updated task:', updatedTask);
  console.log('🔴 assignedAgent:', updatedTask.assignedAgent);
  
  setTasks(prev => prev.map(task => 
    task.id === taskId 
      ? {
          ...task,
          ...updatedTask,
          assignedAgent: 'assignedAgent' in updatedTask 
            ? updatedTask.assignedAgent 
            : task.assignedAgent,
        }
      : task
  ));
  
  console.log('🔴 Table updated');
};
```

---

## 🎯 QUÉ MENSAJES DEBES VER EN CONSOLE

### Al abrir el modal:
```
🔵 Users response status: 200
🔵 Users loaded: [{id: "...", name: "..."}, ...]
```

### Al seleccionar un agente:
```
🟢 Setting assignedAgentId: "user-id-123"
🟢 Found user: {id: "user-id-123", name: "Juan Pérez"}
```

### Al guardar:
```
🟡 PATCH response: {id: "...", assignedAgent: {id: "...", name: "Juan Pérez"}, ...}
🟡 Has assignedAgent? true
🟡 assignedAgent value: {id: "...", name: "Juan Pérez"}
🟡 Calling onUpdate callback
🔴 Table onUpdate called
🔴 Updated task: {...}
🔴 assignedAgent: {id: "...", name: "Juan Pérez"}
🔴 Table updated
```

---

## 🚀 INSTRUCCIONES FINALES

1. **Agrega los logs** en los archivos mencionados
2. **Reinicia el servidor** (`Ctrl+C` y `npm run dev`)
3. **Limpia caché** del navegador (`Ctrl+Shift+R`)
4. **Abre DevTools** (`F12`)
5. **Realiza el flujo completo** (abrir modal → seleccionar agente → guardar)
6. **Copia todos los logs de la consola** y compártelos

Con esos logs podré identificar exactamente dónde está fallando el flujo.

---

## 📋 CHECKLIST DE VERIFICACIÓN

- [ ] Endpoint `/api/users` responde correctamente
- [ ] Modal carga usuarios sin errores
- [ ] Selector muestra la lista de usuarios
- [ ] Se puede seleccionar un usuario
- [ ] Al guardar, PATCH devuelve `assignedAgent`
- [ ] Callback `onUpdate` se ejecuta
- [ ] Tabla se actualiza con el nuevo valor
- [ ] Columna "Agente" muestra el nombre del usuario

---

## 🔧 SI NADA DE ESTO FUNCIONA

Por favor comparte:
1. **Todos los logs de la consola** (con los logs agregados)
2. **Screenshot del modal** mostrando el selector
3. **Screenshot de la tabla** mostrando la columna "Agente"
4. **Response del endpoint** `/api/users` completo
5. **Response del PATCH** a `/api/import-tasks/[id]` completo

Con esa información podré darte una solución exacta.
