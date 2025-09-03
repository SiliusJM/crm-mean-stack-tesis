# 🏗️ CRM - RIA ARJ CONSTRUCCIONES (MEAN STACK)

Sistema CRM desarrollado como parte de la tesis de la universidad para **RIA ARJ CONSTRUCCIONES**, implementado con **MEAN Stack** (MongoDB, Express.js, Angular, Node.js).  
El objetivo principal es optimizar la **gestión de clientes**, centralizando la información en una plataforma automatizada que reduce errores, mejora la comunicación y facilita el seguimiento de oportunidades comerciales.
Incluye login de usuario, registro, edición, eliminación y búsqueda de clientes.
El sistema permite gestionar clientes, ventas, servicios, pagos, colaboradores, comunicaciones y más.

---


## 🚀 Tecnologías utilizadas
- **Frontend:** Angular 17 (con módulos, enrutamiento y componentes)
- **Backend:** Node.js con Express
- **Base de datos:** MongoDB
- **Autenticación:** Login con usuario y contraseña
- **Herramientas adicionales:** Mongoose para modelado de datos
- **Git & GitHub** (control de versiones)

---

## 📌 Características principales
- **Autenticación de usuario** con login (usuario y contraseña).
- **Gestión de clientes**:
  - Registrar cliente con campos: **nombre, apellido, celular, cédula, edad**.
  - Editar información de clientes.
  - Eliminar registros.
  - Listado de los últimos 10 clientes registrados.
  - Buscador de clientes por nombre, apellido o cédula.
- **Frontend en Angular**:
  - Módulo de clientes con componentes reutilizables.
  - Formularios reactivos con validaciones.
  - Navegación con `@NgModule` y `Routing`.
- **Backend en Node.js + Express**:
  - API REST con rutas organizadas.
  - Conexión a **MongoDB** con Mongoose.
  - Validaciones y manejo de errores.
- **Arquitectura limpia** separando frontend y backend para escalabilidad.

---

## ⚙️ Funcionalidades principales
- 🔑 **Login de usuario** (autenticación básica con usuario y contraseña).
- 👥 **Gestión de clientes**:
  - Registrar nuevos clientes
  - Editar información existente
  - Eliminar clientes
  - Buscar clientes por cédula, nombre o apellido
- 📋 **Listado de clientes**:
  - Muestra los últimos 10 clientes registrados
  - Tabla interactiva con opciones de acción
- 📝 **Formulario de registro de clientes**:
  - Nombre
  - Apellido
  - Celular
  - Cédula
  - Edad
- ⬅️ Botón para regresar y botón para registrar.

---

# 📋 Vistas presentes en el sistema CRM

- Vista de Login
- Vista para cambiar la contraseña
- Vista para agregar un cliente
- Vista para editar un cliente
- Vista para agregar nueva tarea
- Vista de orden de compra generado
- Vista generar una nueva venta
- Vista de servicios que ofrece la empresa
- Vista crear nuevo servicio
- Dashboard de métricas
- Vista Llamadas realizadas al cliente
- Vista para agregar nueva llamada realizada
- Vista Correos enviados al cliente
- Vista para enviar un correo al cliente
- Vista Tareas del cliente
- Vista Actividades del cliente
- Vista resumen de ventas generadas
- Vista de clientes
- Vista Archivos del cliente
- Vista para agregar y editar un colaborador
- Vista de colaboradores
- Vista para registrar pago de cliente
- Vista de pagos realizados del cliente
- Vista de email marketing
- Vista crear nueva lista de contactos

---

# 📦 Estructura del proyecto

## Backend (Node.js + Express + MongoDB)
  - **models:** Definición de esquemas con Mongoose.
  - **routes:** Rutas para clientes y autenticación.
  - **controllers:** Lógica de negocio.
  - **app.js:** Punto de entrada del servidor.
  - **.env:** Variables de entorno **Por temas de seguridad se subió un ejemplo**.
    
## Frontend (Angular)
  - **auth:** Módulo de login.
  - **clientes:** Módulo de clientes.
  - **services:** Servicios para consumir APIs.
  - **app.module.ts:** Configuración principal.
    
---
# ▶️ Cómo ejecutar el proyecto
## 1. Clonar el repositorio

```
git clone https://github.com/SiliusJM/crm-mean-stack-tesis.git
```

## 2. Instalar dependencias y ejecutar Backend
Abre una terminal y navega a la **carpeta del backend**

> Instala las dependencias:
```
cd  BACK
npm  install
npm  start
```
> **Nota:** El **backend** corre en http://localhost:4201
## 3. Instalar dependencias y ejecutar Frontend
Abre una terminal y navega a la **carpeta del frontend**

> Instala las dependencias:
```
cd  Crm_Front
npm  install  -g  @angular/cli
npm  install
ng  serve
```
> **Nota:** El **frontend** corre en http://localhost:4200

# ⚙️ Configuración de claves y archivos sensibles
Por seguridad, los archivos con claves privadas o públicas no están incluidos en este repositorio.
**`¿Qué hacer después de clonar?`**

 1. **Claves Web Push (VAPID)**
 - Genera tus propias claves VAPID en web-push-codelab.glitch.me o usando la herramienta de tu preferencia.
 - Copia el archivo **src/app/services/global.example.ts** a **src/app/services/global.ts** y coloca tu clave pública en el campo **VAPID_PUBLIC_KEY**.
 2. **Variables de entorno del backend**
 -   Crea un archivo  `.env`  en la raíz del backend (`/BACK`) con tus propias variables.
 > **Nota:** **Nunca subas tus claves reales al repositorio público. Usa `.env.example` para mostrar la estructura.**
 
 ## 🗝️ ¿De dónde obtener las claves del archivo  `.env`?
|     Variable           |Descripción|Cómo obtenerla / Generarla|
|----------------|-------------------------------|-----------------------------|
|`VAPID_PUBLIC_KEY`|Clave pública para notificaciones push web            |Genera tus claves VAPID en web-push-codelab.glitch.me o usando `web-push` npm            |
|`VAPID_PRIVATE_KEY`          |Clave privada para notificaciones push web	            |Igual que la pública, se genera en el mismo proceso           |
|`API_BREVO`|API Key para el servicio de email Brevo (antes Sendinblue)|Crea una cuenta en [Brevo](https://www.brevo.com) y genera tu API Key en el panel de desarrollador|
|`PASSWORD_DEFECTO`          |Contraseña por defecto para nuevos usuarios            |Define la contraseña que desees usar por defecto            |
|`COMPANY_NAME`        |Nombre de tu empresa|Escribe el nombre de tu empresa|
|`EMAIL_COMPANY`          |Email principal de la empresa            |Usa el correo corporativo que prefieras            |
|`USER_SMTP`|Usuario SMTP para envío de correos|Usa el correo configurado en tu proveedor SMTP (Gmail, Outlook, etc.)|
|`PASS_SMTP`         |Contraseña SMTP para envío de correos            |Genera una contraseña de aplicación en tu proveedor de correo (por ejemplo, Gmail: [aquí](https://kinsta.com/es/blog/gmail-smtp-servidor/))            |
|`SECRET`|Clave secreta para JWT y otras funciones internas|Genera una cadena aleatoria segura|
|`EMAIL_ADMIN`|Email del administrador            |Usa el correo del administrador           |
|`PASS_ADMIN`|Contraseña del administrador|Define la contraseña del administrador|



# 📌 Notas

-   Se utilizó Angular con NgModules (no standalone).
-   Autenticación básica para login.
-   Uso de MongoDB Atlas o local según configuración.

### Recuerda
Nunca subas tus claves reales al repositorio. 
Proporciona archivos de ejemplo y documentación clara para que otros usuarios puedan configurar el sistema correctamente.

