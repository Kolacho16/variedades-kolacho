# MUSI K

Primera etapa: reproductor web móvil para archivos de audio que el usuario seleccione desde su propio dispositivo.

## Uso
1. Abre la página publicada desde un navegador compatible.
2. Pulsa **Añadir música** o **Importar canciones**.
3. Selecciona archivos de audio disponibles en tu dispositivo.
4. Reproduce, pausa, avanza, retrocede y busca dentro de la colección importada.

Los archivos se reproducen localmente en el navegador. Esta primera versión no sube música a un servidor ni incluye un catálogo comercial.

## MUSI K Premium
- Precio previsto: **$10.000 COP por 30 días**.
- Activación manual después de verificar el pago.
- El usuario podrá enviar una solicitud y el administrador podrá aprobarla o rechazarla.
- El esquema SQL inicial está en `supabase/premium-manual.sql`.
- Este esquema aún debe ejecutarse en el proyecto Supabase propio de MUSI K y conectarse a la interfaz antes de que Premium funcione para usuarios reales.

## Funciones incorporadas en el reproductor inicial
- Favoritos locales.
- Biblioteca local persistente en el navegador mediante IndexedDB (los audios permanecen en el dispositivo).
- Creación de playlists locales, reproducción continua en orden, controles anterior/siguiente dentro de la lista y opción para eliminar playlists.
- Manifiesto e icono para instalación como web app; caché básica de la interfaz.
- Reproducción aleatoria.
- Repetir lista o canción.
- Barra de progreso con búsqueda de posición.
- Búsqueda por título y artista.

Estas funciones operan con archivos de audio que el usuario importa desde su dispositivo; todavía no constituyen un catálogo de streaming.

## Próximas etapas
- Completar la conexión de autenticación Supabase: la pantalla de cuenta y los módulos iniciales ya están en el proyecto; falta configurar la URL y la clave pública del proyecto MUSI K y probar registro/inicio de sesión.
- Implementar solicitud de Premium y panel privado de administración.
- Definir las funciones gratuitas y las exclusivas de Premium.
- Persistencia de biblioteca y listas de reproducción.
- Mejoras de accesibilidad y experiencia móvil.
- Catálogo de artistas y música con licencias o permisos adecuados.
- Empaquetado Android y pruebas.

MUSI K es un proyecto independiente. No está afiliado a Spotify ni utiliza su marca o catálogo.


## Configuración de cuenta (pendiente de credenciales)
- `supabase-config.js` contiene marcadores de posición para la URL del proyecto Supabase y la clave pública anon/publishable.
- `auth.js` implementa el flujo inicial de registro, inicio y cierre de sesión con Supabase Auth.
- No se debe colocar nunca una clave `service_role` en la aplicación ni publicarla en GitHub.
- Hasta completar la configuración, la pantalla de cuenta informa que la conexión está pendiente y mantiene desactivados los botones de autenticación.
