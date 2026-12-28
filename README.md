# FITFORGE

Aplicación web progresiva (PWA) para planificar entrenamientos, registrar sesiones y seguir el progreso personal.

## Arquitectura

FITFORGE usa una estructura web directa: `index.html`, JavaScript y CSS nativos, `manifest.json`, iconos SVG y un service worker. No necesita Next.js ni un proceso de compilación.

## Funciones incluidas en esta primera versión

- Panel de inicio y resumen semanal.
- Plantilla semanal de entrenamiento según los días disponibles.
- Registro de sesiones de fuerza y cardio.
- Registro de series, repeticiones, peso y esfuerzo percibido.
- Biblioteca inicial de ejercicios con indicaciones técnicas.
- Temporizador de descanso.
- Historial de sesiones, volumen estimado y mediciones de peso corporal.
- Perfil con objetivo, nivel, disponibilidad y lugar de entrenamiento.
- Guardado local en el navegador y exportación/importación de respaldo JSON.
- Instalación como PWA y caché básica para abrir la app sin conexión.

## Datos y sincronización

Los datos de esta versión se guardan localmente en el navegador mediante `localStorage`. La sincronización entre dispositivos y la conexión con el proyecto Supabase se implementarán en una fase posterior, con autenticación y políticas de seguridad adecuadas. No se reutilizan credenciales ni datos del proyecto Panadería.

## Publicación

Es un sitio estático. En Vercel se debe seleccionar el preset **Other**, dejar vacío el comando de build y usar `.` como directorio de salida. La URL debe servirse por HTTPS para instalar la PWA.

## Importante

Esta versión es una base funcional inicial. Las recomendaciones del plan son plantillas editables, no una evaluación médica ni una medición automática de recuperación muscular.
