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
- Probar el flujo de registro e inicio de sesión y las solicitudes Premium después de configurar Supabase y ejecutar el SQL.
- Definir las funciones gratuitas y las exclusivas de Premium.
- Persistencia de biblioteca y listas de reproducción.
- Mejoras de accesibilidad y experiencia móvil.
- Catálogo de artistas y música con licencias o permisos adecuados.
- Empaquetado Android mediante Capacitor y GitHub Actions; la APK de depuración se publicará como artefacto cuando la compilación termine correctamente.

MUSI K es un proyecto independiente. No está afiliado a Spotify ni utiliza su marca o catálogo.


## Configuración de cuenta (pendiente de credenciales)
- `supabase-config.js` contiene marcadores de posición para la URL del proyecto Supabase y la clave pública anon/publishable.
- `auth.js` implementa el flujo inicial de registro, inicio y cierre de sesión con Supabase Auth.
- No se debe colocar nunca una clave `service_role` en la aplicación ni publicarla en GitHub.
- Hasta completar la configuración, la pantalla de cuenta informa que la conexión está pendiente y mantiene desactivados los botones de autenticación.


## Preparación Android
- Proyecto Capacitor: `capacitor.config.json`, identificador `com.kolacho.musik`.
- `npm run build` prepara la carpeta `www` con los archivos de la aplicación.
- El flujo `.github/workflows/musi-k-android.yml` compila una APK de depuración en GitHub Actions cuando hay cambios en `musi-k/` o al ejecutarlo manualmente desde la pestaña Actions.
- La APK todavía debe instalarse y probarse en teléfonos reales antes de considerarla lista. Esta compilación de depuración no es una versión firmada para Google Play.

## Conectar Supabase y activar Premium
1. Crea un proyecto Supabase separado para MUSI K.
2. En `supabase-config.js`, reemplaza los dos marcadores por la Project URL y la clave pública anon/publishable de MUSI K. Nunca uses la clave secreta `service_role` en la app.
3. En Supabase, configura la URL del sitio y la URL de redirección de GitHub Pages como permitidas para Auth.
4. Crea primero tu cuenta de administrador en MUSI K.
5. Ejecuta una sola vez `supabase/premium-manual.sql` en el SQL Editor del proyecto.
6. El correo de administrador configurado en el SQL debe existir en Authentication > Users; si se cambia, actualiza el correo dentro del INSERT del final del SQL antes de ejecutarlo.
7. La app permite enviar solicitudes y el panel de administrador permite aprobarlas por 30 días o rechazarlas. La verificación del pago sigue siendo manual.


## Catálogo abierto en línea (primera integración)
- La pestaña **Explorar** consulta el buscador público de Internet Archive para localizar audio con licencias CC BY, CC BY-SA, CC0 o marca de dominio público.
- La aplicación comprueba los metadatos de licencia del elemento y busca archivos MP3 u OGG para reproducirlos desde el alojamiento original.
- Cada resultado incluye un enlace a la ficha original para revisar la licencia y los créditos del artista.
- El audio se transmite desde Internet Archive; MUSI K no descarga ni almacena copias de esas grabaciones.
- La disponibilidad, los metadatos y la reproducción dependen del servicio externo. Las licencias son declaradas por quien sube el contenido y deben verificarse en la ficha original antes de cualquier reutilización.
- Esta integración no incluye música comercial protegida ni promete un catálogo completo. El filtro inicial prioriza licencias que permiten compartir con atribución o dominio público.
