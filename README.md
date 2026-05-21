# CMS MultiPaís — Latinoamérica Comparte

Sistema de gestión de contenido multi-país con portal público y panel administrativo. Desarrollado para la Fundación **Latinoamérica Comparte**.

## Países soportados

| País   | Slug       | Código |
| ------ | ---------- | ------ |
| Colombia | colombia | CO     |
| Argentina | argentina | AR   |
| Chile   | chile      | CL     |
| Ecuador | ecuador    | EC     |

---

## Stack técnico

| Capa     | Tecnología                                    |
| -------- | --------------------------------------------- |
| Backend  | Node.js + Express 5 + Supabase JS             |
| Frontend | React 19 + Vite 8 + React Router 7            |
| Estilos  | Bootstrap 5.3 + Bootstrap Icons + CSS Modules |
| DB       | PostgreSQL (Supabase)                         |
| Storage  | Supabase Storage (bucket `cms-media`)         |
| Auth     | JWT + bcryptjs                                |
| Uploads  | Multer (memory storage)                       |

---

## Módulos del sistema

### Portal público
Rutas accesibles sin autenticación para cada país:
- **Noticias** — listado y detalle de noticias publicadas
- **Testimonios** — listado y detalle de testimonios publicados
- **Solicitudes de contacto** — formulario público para que visitantes envíen consultas

### Panel administrativo (`/admin/*`)
Rutas protegidas por JWT + roles:
- **Dashboard** — resumen con métricas de todos los módulos
- **Noticias** — CRUD completo con imágenes y video
- **Testimonios** — CRUD completo con fotos y redes sociales
- **Solicitudes** — gestión de solicitudes recibidas (solo superadmin y admin_pais)
- **Usuarios** — CRUD de usuarios del sistema (solo superadmin)
- **Auditoría** — bitácora de acciones (solo superadmin y admin_pais)
- **Archivos** — registro y subida de archivos multimedia

---

## Roles y permisos

| Capacidad | superadmin | admin_pais | editor |
|-----------|:----------:|:----------:|:------:|
| Iniciar sesión | ✅ | ✅ | ✅ |
| Actualizar perfil propio | ✅ | ✅ | ✅ |
| Cambiar contraseña propia | ✅ | ✅ | ✅ |
| CRUD usuarios | ✅ | ❌ | ❌ |
| CRUD noticias (país asignado) | ✅ (todos) | ✅ (suyo) | ✅ (suyo) |
| Subir imagen/video a noticia | ✅ | ✅ | ✅ |
| Eliminar noticia | ✅ | ✅ | ❌ |
| CRUD testimonios (país asignado) | ✅ (todos) | ✅ (suyo) | ✅ (suyo) |
| Eliminar testimonio | ✅ | ✅ | ❌ |
| Listar/editar solicitudes | ✅ (todas) | ✅ (suyas) | ❌ |
| Ver bitácora de auditoría | ✅ (todo) | ✅ (su país) | ❌ |
| CRUD archivos | ✅ | ✅ | ✅ |
| Eliminar archivo | ✅ | ✅ | ❌ |

### Reglas de negocio
- **admin_pais** y **editor** solo operan sobre el país que tienen asignado
- **editor** no puede eliminar ningún contenido ni gestionar solicitudes/auditoría
- **superadmin** puede operar sobre cualquier país
- Protección contra fuerza bruta: 3 intentos fallidos de login → bloqueo de 10 segundos

---

## API endpoints

### Autenticación (`/api/auth`)
| Método | Ruta | Auth | Roles |
|--------|------|------|-------|
| POST | `/api/auth/login` | — | Público |
| PATCH | `/api/auth/me` | JWT | Cualquiera |
| PATCH | `/api/auth/change-my-password` | JWT | Cualquiera |
| GET | `/api/auth/security-question/me` | JWT | Cualquiera |
| PATCH | `/api/auth/security-question` | JWT | Cualquiera |
| POST | `/api/auth/security-question` | — | Público |
| POST | `/api/auth/forgot-password` | — | Público |

### Países (`/api/paises`)
| Método | Ruta | Auth | Roles |
|--------|------|------|-------|
| GET | `/api/paises` | JWT | superadmin, admin_pais, editor |

### Usuarios (`/api/users`)
| Método | Ruta | Auth | Roles |
|--------|------|------|-------|
| GET | `/api/users` | JWT | superadmin |
| POST | `/api/users` | JWT | superadmin |
| PUT/PATCH | `/api/users/:id` | JWT | superadmin |
| DELETE | `/api/users/:id` | JWT | superadmin |
| DELETE | `/api/users/:id/permanent` | JWT | superadmin |

### Noticias (`/api/noticias`)
| Método | Ruta | Auth | Roles |
|--------|------|------|-------|
| GET | `/api/noticias` | JWT | superadmin, admin_pais, editor |
| GET | `/api/noticias/:id` | JWT | superadmin, admin_pais, editor |
| POST | `/api/noticias` | JWT | superadmin, admin_pais, editor |
| PUT | `/api/noticias/:id` | JWT | superadmin, admin_pais, editor |
| PATCH | `/api/noticias/:id` | JWT | superadmin, admin_pais, editor |
| PATCH | `/api/noticias/:id/estado` | JWT | superadmin, admin_pais, editor |
| DELETE | `/api/noticias/:id` | JWT | superadmin, admin_pais |
| PATCH | `/api/noticias/:id/imagen` | JWT+upload | superadmin, admin_pais, editor |
| PATCH | `/api/noticias/:id/video-url` | JWT | superadmin, admin_pais, editor |
| PATCH | `/api/noticias/:id/video` | JWT+upload | superadmin, admin_pais, editor |

### Testimonios (`/api/testimonios`)
| Método | Ruta | Auth | Roles |
|--------|------|------|-------|
| GET | `/api/testimonios` | JWT | superadmin, admin_pais, editor |
| GET | `/api/testimonios/:id` | JWT | superadmin, admin_pais, editor |
| POST | `/api/testimonios` | JWT | superadmin, admin_pais, editor |
| PUT | `/api/testimonios/:id` | JWT | superadmin, admin_pais, editor |
| PATCH | `/api/testimonios/:id` | JWT | superadmin, admin_pais, editor |
| PATCH | `/api/testimonios/:id/estado` | JWT | superadmin, admin_pais, editor |
| DELETE | `/api/testimonios/:id` | JWT | superadmin, admin_pais |
| PATCH | `/api/testimonios/:id/foto` | JWT+upload | superadmin, admin_pais, editor |

### Solicitudes de contacto (`/api/solicitudes`)
| Método | Ruta | Auth | Roles |
|--------|------|------|-------|
| POST | `/api/solicitudes/public` | — | Público |
| GET | `/api/solicitudes` | JWT | superadmin, admin_pais |
| GET | `/api/solicitudes/:id` | JWT | superadmin, admin_pais |
| PUT/PATCH | `/api/solicitudes/:id` | JWT | superadmin, admin_pais |
| PATCH | `/api/solicitudes/:id/estado` | JWT | superadmin, admin_pais |
| DELETE | `/api/solicitudes/:id` | JWT | superadmin, admin_pais |

### Archivos (`/api/archivos`)
| Método | Ruta | Auth | Roles |
|--------|------|------|-------|
| GET | `/api/archivos` | JWT | superadmin, admin_pais, editor |
| GET | `/api/archivos/:id` | JWT | superadmin, admin_pais, editor |
| POST | `/api/archivos` | JWT | superadmin, admin_pais, editor |
| POST | `/api/archivos/upload` | JWT+upload | superadmin, admin_pais, editor |
| PUT/PATCH | `/api/archivos/:id` | JWT | superadmin, admin_pais, editor |
| DELETE | `/api/archivos/:id` | JWT | superadmin, admin_pais |

### Auditoría (`/api/auditoria`)
| Método | Ruta | Auth | Roles |
|--------|------|------|-------|
| GET | `/api/auditoria` | JWT | superadmin, admin_pais |
| GET | `/api/auditoria/:id` | JWT | superadmin, admin_pais |

### Portal público (`/api/public`) — sin autenticación
| Método | Ruta |
|--------|------|
| GET | `/api/public/paises/:paisSlug/noticias` |
| GET | `/api/public/paises/:paisSlug/noticias/:noticiaSlug` |
| GET | `/api/public/paises/:paisSlug/testimonios` |
| GET | `/api/public/paises/:paisSlug/testimonios/:id` |

---

## Esquema de base de datos (PostgreSQL)

### Tablas principales

- **paises** — países del sistema (id, nombre, codigo, slug, estado)
- **roles** — roles del sistema (id, nombre)
- **usuarios** — usuarios del CMS (id, nombre, apellido, email, username, password_hash, rol_id, pais_id, estado, login_intentos, pregunta_seguridad, respuesta_seguridad_hash)
- **noticias** — noticias por país (id, pais_id, titulo, slug, resumen, contenido, imagen_principal_url, video_url, video_tipo, autor_id, estado, fecha_publicacion)
- **testimonios** — testimonios por país (id, pais_id, nombre, cargo, empresa, contenido, foto_url, instagram_url, facebook_url, estado, destacado, autor_id)
- **solicitudes_contacto** — solicitudes del formulario público (id, pais_id, nombre, correo, telefono, finalidad, mensaje, estado, observaciones_admin)
- **bitacora_auditoria** — registro de acciones (id, usuario_id, accion, modulo, registro_id, descripcion, ip)
- **archivos** — archivos multimedia subidos (id, nombre_archivo, url, tipo_archivo, modulo, bucket, storage_path, subido_por)

---

## Configuración y despliegue

### Variables de entorno

**Backend (`backend/.env`)**
```env
PORT=3001
SUPABASE_URL=https://znwbbxtgzsvmynbvwojq.supabase.co
SUPABASE_ANON_KEY=...
SUPABASE_SERVICE_ROLE_KEY=...
JWT_SECRET=clave_super_segura_cms_multipais_santotomas_26
JWT_EXPIRES_IN=2h
```

**Frontend (`frontend/.env`)**
```env
VITE_API_URL=http://localhost:3001/api
VITE_PUBLIC_COUNTRY=argentina
```

### Scripts disponibles

**Backend**
```bash
npm run dev            # nodemon (desarrollo)
npm start              # node (producción)
npm run create-superadmin  # crea usuario superadmin por defecto
npm run create-test-users  # crea usuarios de prueba
```

**Frontend**
```bash
npm run dev            # servidor de desarrollo Vite
npm run build          # build de producción
npm run preview        # previsualizar build
```

### Supabase Storage
- Bucket: `cms-media`
- Modo: **Público**
- Almacena imágenes, PDFs y videos

### Tipos de archivo permitidos (uploads)
| Tipo | Extensiones |
|------|------------|
| Imágenes | JPEG, PNG, WebP, GIF |
| Documentos | PDF |
| Videos | MP4, WebM, OGG |

Límite: **100 MB** por archivo.

---

## Usuarios por defecto (desarrollo)

| Usuario | Rol | Contraseña | País |
|---------|-----|-----------|------|
| superadmin | superadmin | superadmin123* | — |
| admin_argentina | admin_pais | admin123* | Argentina |
| editor_argentina | editor | editor123* | Argentina |

---

## Rutas del frontend

### Portal público
| Ruta | Página |
|------|--------|
| `/` | Home |
| `/paises/:paisSlug/noticias` | Noticias públicas |
| `/paises/:paisSlug/noticias/:noticiaSlug` | Detalle de noticia |
| `/paises/:paisSlug/testimonios` | Testimonios públicos |
| `/paises/:paisSlug/testimonios/:id` | Detalle de testimonio |
| `/paises/:paisSlug/solicitudes` | Formulario de contacto |

### Panel admin
| Ruta | Página | Roles |
|------|--------|-------|
| `/admin/login` | Login | Público |
| `/admin/dashboard` | Dashboard | Todos |
| `/admin/noticias` | Listado de noticias | Todos |
| `/admin/noticias/create` | Crear noticia | Todos |
| `/admin/noticias/:id/edit` | Editar noticia | Todos |
| `/admin/testimonios` | Listado de testimonios | Todos |
| `/admin/testimonios/create` | Crear testimonio | Todos |
| `/admin/testimonios/:id/edit` | Editar testimonio | Todos |
| `/admin/solicitudes` | Solicitudes recibidas | superadmin, admin_pais |
| `/admin/solicitudes/:id/edit` | Gestionar solicitud | superadmin, admin_pais |
| `/admin/users` | Usuarios del sistema | superadmin |
| `/admin/users/create` | Crear usuario | superadmin |
| `/admin/users/:id/edit` | Editar usuario | superadmin |
| `/admin/auditoria` | Bitácora de auditoría | superadmin, admin_pais |

---

## Licencia

Proyecto interno de la Fundación **Latinoamérica Comparte**.
