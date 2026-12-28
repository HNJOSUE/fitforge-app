# FITFORGE

Aplicación web progresiva para organizar entrenamiento, cardio y progreso personal.

## Funciones actuales

- Panel de inicio con recomendación del día.
- Calendario semanal que separa fuerza, cardio y recuperación.
- Plantillas de fuerza según los días seleccionados por la persona.
- Programación de cardio en días sin fuerza, con preferencia por intensidad conversacional.
- Regla conservadora para evitar HIIT, sprints o cardio duro cuando se acaba de registrar trabajo de piernas.
- Registro de fuerza: ejercicios, series, repeticiones, peso y esfuerzo percibido.
- Registro de cardio, duración e intensidad percibida.
- Biblioteca de ejercicios con indicaciones técnicas.
- Temporizador de descanso, historial, mediciones de peso y progreso.
- Preferencias de recordatorio y avisos del navegador mientras la app está abierta.
- Importación y exportación de respaldo JSON.
- PWA instalable con caché básica para uso sin conexión.

## Diseño y tecnología

Aplicación estática con HTML, CSS y JavaScript nativos. Incluye fondos con gradientes, acentos luminosos, animaciones sutiles, microinteracciones, diseño adaptable a móvil y escritorio, manifiesto PWA e iconos SVG.

## Datos, avisos y sincronización

Los datos se guardan localmente en el navegador. Los recordatorios locales requieren que FITFORGE esté abierta y que el navegador permita notificaciones. Para notificaciones fiables con la aplicación cerrada se requiere un servicio push y un backend. La sincronización multidispositivo con Supabase, autenticación y políticas RLS se implementará en una fase posterior.

## Criterios de entrenamiento

El calendario es una plantilla orientativa, no un diagnóstico ni una medición fisiológica de recuperación. Las recomendaciones de cardio son conservadoras y se basan en los registros introducidos; no garantizan por sí solas evitar toda interferencia con la fuerza o la hipertrofia. Ajusta volumen e intensidad a tu experiencia, sueño, molestias y recuperación. Si aparece dolor agudo, detén la actividad y busca orientación profesional.

## Publicación

Es un sitio estático. En Vercel selecciona el preset **Other**, deja vacío el comando de build y usa `.` como directorio de salida. Se necesita HTTPS para instalar la PWA.

## Modo Entrenador Guiado

- Reproductor de fuerza ejercicio por ejercicio, con avance y retroceso.
- Seguimiento de series completadas, repeticiones, carga y RPE.
- Descanso automático de 90 segundos, con pausa y opción de saltarlo.
- Ilustraciones SVG animadas originales por familia de movimiento (empuje, sentadilla, bisagra, tracción, core y tren superior), junto con instrucciones y equipo según Casa/Gimnasio.
- Las ilustraciones son guías visuales esquemáticas; no son videos reales ni sustituyen la demostración de un entrenador.

## Referencias visuales de ejercicios

El reproductor consulta el catálogo público de ejercicios de wger para intentar mostrar videos e imágenes fotográficas reales, junto con instrucciones y créditos cuando están disponibles. La app prioriza imágenes marcadas como estilo Photo y videos publicados por la fuente; no inventa una demostración cuando no encuentra material fotográfico. Las referencias requieren conexión a internet. Consulta la fuente y la licencia indicadas para cada ejercicio antes de reutilizar o redistribuir el material. Más información: https://wger.de y https://wger.de/api/v2/exerciseinfo/.
