# Base Auth Express

Sistema de autenticación básico con Express.js, Prisma y SQLite.

## 🚀 Configuración del Proyecto

### 1. Inicializar el proyecto Node.js

```bash
# Crear package.json con configuración por defecto
npm init -y
```

### 2. Instalar dependencias principales

```bash
# Instalar Express y dependencias de producción
npm install express bcrypt jsonwebtoken cors helmet dotenv

# Instalar Prisma (ORM para base de datos)
npm install prisma @prisma/client
```

### 3. Instalar dependencias de desarrollo

```bash
# Herramientas de desarrollo
npm install --save-dev nodemon

# Alternativa más completa con herramientas adicionales
npm install --save-dev nodemon jest supertest
```

## 🗄️ Configuración de Prisma

### 4. Inicializar Prisma

```bash
# Crear configuración inicial de Prisma
npx prisma init --datasource-provider sqlite
```

Este comando crea:
- `prisma/schema.prisma` - Esquema de la base de datos
- `.env` - Variables de entorno (incluyendo DATABASE_URL)

### 5. Configurar el esquema de base de datos

Edita `prisma/schema.prisma` con tu modelo de datos y luego:

```bash
# Crear y aplicar la primera migración
npx prisma migrate dev --name init
```

### 6. Generar el cliente de Prisma

```bash
# Generar el cliente de Prisma (se ejecuta automáticamente con migrate)
npx prisma generate
```

## 🔧 Scripts de desarrollo

### 7. Configurar scripts en package.json

Agrega estos scripts a tu `package.json`:

```json
{
  "scripts": {
    "start": "node src/app.js",
    "dev": "nodemon src/app.js",
    "db:migrate": "npx prisma migrate dev",
    "db:reset": "npx prisma migrate reset",
    "db:studio": "npx prisma studio",
    "db:generate": "npx prisma generate"
  }
}
```

## 🏃‍♂️ Ejecutar el proyecto

### 8. Comandos para desarrollo

```bash
# Iniciar en modo desarrollo (con hot reload)
npm run dev

# Iniciar en modo producción
npm start
```

### 9. Comandos de base de datos

```bash
# Ver datos en interfaz web (Prisma Studio)
npm run db:studio

# Aplicar nuevas migraciones
npm run db:migrate

# Resetear base de datos (¡CUIDADO: borra todos los datos!)
npm run db:reset

# Regenerar cliente de Prisma después de cambios en schema
npm run db:generate
```

## 📁 Estructura del proyecto

```
Base-auth-express/
├── prisma/
│   ├── schema.prisma      # Esquema de la base de datos
│   ├── migrations/        # Historial de migraciones
│   └── dev.db            # Base de datos SQLite (no se sube a Git)
├── src/
│   ├── app.js            # Servidor principal
│   ├── prisma.js         # Configuración de Prisma
│   ├── controllers/      # Lógica de negocio
│   ├── middleware/       # Middlewares personalizados
│   ├── routes/          # Rutas de la API
│   └── utils/           # Utilidades
├── .env                 # Variables de entorno (no se sube a Git)
├── .gitignore          # Archivos ignorados por Git
├── package.json        # Configuración del proyecto
└── README.md          # Este archivo
```

## 🔐 Variables de entorno

Crea un archivo `.env` con:

```env
# Database
DATABASE_URL="file:./dev.db"

# JWT
JWT_SECRET="tu_clave_secreta_muy_segura_aqui"
JWT_EXPIRES_IN="7d"

# Server
PORT=3000
NODE_ENV="development"
```

## 📋 Comandos de migración de Prisma

### Workflow típico de desarrollo:

```bash
# 1. Modificar prisma/schema.prisma
# 2. Crear migración
npx prisma migrate dev --name "descripcion_del_cambio"

# 3. El cliente se regenera automáticamente
# 4. Verificar cambios en Prisma Studio
npx prisma studio
```

### Comandos útiles de migración:

```bash
# Ver estado de migraciones
npx prisma migrate status

# Aplicar migraciones pendientes
npx prisma migrate deploy

# Resetear base de datos y aplicar todas las migraciones
npx prisma migrate reset

# Crear migración personalizada (sin aplicar)
npx prisma migrate dev --create-only
```

## 🔄 Instalación completa desde cero

Para configurar el proyecto completo ejecuta estos comandos en orden:

```bash
# 1. Clonar repositorio
git clone https://github.com/luxcas213/Base-auth-express.git
cd Base-auth-express

# 2. Instalar dependencias
npm install

# 3. Configurar variables de entorno
cp .env.example .env
# Editar .env con tus configuraciones

# 4. Configurar base de datos
npx prisma migrate dev

# 5. Iniciar proyecto
npm run dev
```

## 🛠️ Dependencias incluidas

### Producción:
- **express** - Framework web
- **bcrypt** - Encriptación de contraseñas
- **jsonwebtoken** - Manejo de JWT
- **cors** - Configuración de CORS
- **helmet** - Seguridad HTTP
- **dotenv** - Variables de entorno
- **prisma** - ORM
- **@prisma/client** - Cliente de Prisma

### Desarrollo:
- **nodemon** - Hot reload para desarrollo

## 🚨 Notas importantes

1. **Nunca subas** el archivo `.env` a Git (contiene secrets)
2. **Nunca subas** `prisma/dev.db` a Git (base de datos local)
3. **Sí sube** las migraciones (`prisma/migrations/`) a Git
4. **Ejecuta** `npx prisma generate` después de cambios en el schema
5. **Usa** `npx prisma studio` para visualizar datos fácilmente

## 📞 Comandos de ayuda

```bash
# Ver ayuda de Prisma
npx prisma --help

# Ver ayuda específica de migraciones
npx prisma migrate --help

# Ver versión de Prisma
npx prisma version
```
