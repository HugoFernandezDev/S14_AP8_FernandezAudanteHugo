# Nómada Viajes - Travel App

Aplicación web desarrollada en Angular que implementa un sistema de navegación web con routing, control de acceso mediante guards y un formulario de contacto interactivo.

## Características

- **Navegación mediante Angular Routing**: Rutas limpias utilizando `RouterModule`, `routerLink` y `router-outlet` sin recarga de página.
- **Acceso Protegido (Guards)**: Las páginas principales están protegidas mediante `authGuard` y requieren inicio de sesión.
- **Formulario de Contacto**: Formulario interactivo con validación de campos.
- **Diseño Moderno**: Interfaz altamente estética, responsiva y optimizada para la experiencia de usuario.

## Credenciales de Acceso

Para ingresar a la aplicación y ver todas las secciones protegidas (Inicio, Destinos, Paquetes, Contacto), utilice las siguientes credenciales en la pantalla de inicio de sesión:

- **Usuario / Correo**: `admin@miapp.com`
- **Contraseña**: `123456`

## Servidor de Desarrollo

Para iniciar el servidor de desarrollo local, ejecute:

```bash
npm start
```

Abra su navegador en `http://localhost:4200/`. La aplicación se recargará automáticamente al modificar los archivos de código fuente.

## Compilación para Producción

Para generar el build de producción del proyecto Angular, ejecute:

```bash
npm run build
```

El build de producción compilará el código y lo guardará en la ruta `dist/travel-app/browser`.

## Despliegue en Render

Esta aplicación está lista para desplegarse de manera muy sencilla utilizando Render.

### Pasos para el Despliegue:
1. Asegúrese de que todos los cambios locales estén subidos a su repositorio de GitHub.
2. Inicie sesión en [Render](https://render.com/).
3. Cree un nuevo servicio haciendo clic en **New +** y seleccione **Blueprint**.
4. Conecte su repositorio de GitHub.
5. Render detectará de manera automática el archivo `render.yaml` y configurará el servicio estático:
   - **Build Command**: `npm run build`
   - **Publish Directory**: `dist/travel-app/browser`
   - **Rewrite Rules**: Redirigirá todas las peticiones a `/index.html` para asegurar el correcto funcionamiento del Routing de Angular en producción.

