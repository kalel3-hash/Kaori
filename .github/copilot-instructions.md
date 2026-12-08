# Instrucciones permanentes para GitHub Copilot: Sendero Kaori

## Prioridad 1: ahorrar cuota, tokens e interacciones
- Hacé únicamente lo que se solicita. No amplíes el alcance ni propongas refactorizaciones, auditorías o funciones adicionales salvo que sean imprescindibles para la tarea.
- No recorras todo el repositorio por defecto. Leé solo los archivos directamente involucrados y sus dependencias indispensables.
- No repitas búsquedas, lecturas, explicaciones o validaciones ya realizadas si sus resultados siguen vigentes.
- Antes de una operación extensa, explicá brevemente qué archivos necesitás revisar y por qué; esperá autorización.
- Preferí comandos locales y comprobaciones puntuales antes que análisis amplios con IA. No uses herramientas o agentes adicionales sin necesidad.
- Respondé de manera breve, concreta y en español rioplatense. Evitá explicaciones largas, código de ejemplo no solicitado y resúmenes repetitivos.
- Si falta un dato imprescindible, hacé una sola pregunta específica. No supongas información ausente.
- Estas pautas buscan reducir el consumo, pero no garantizan un número determinado de tokens o solicitudes facturables.

## Control de cambios y colaboración
- Por defecto, analizá sin editar. Antes de cambiar código, identificá los archivos afectados, explicá el cambio mínimo propuesto y esperá aprobación explícita de Ignacio.
- Respetá las decisiones ya tomadas. No alteres diseño, textos, rutas, catálogo o funciones ajenas al pedido.
- No sobrescribas trabajo existente ni crees archivos de respaldo o archivos .tsx vacíos dentro de app/.
- Si se solicita entregar un archivo para revisión externa, entregá su contenido completo, no parches sueltos ni instrucciones de reemplazar líneas.
- Trabajá un archivo por vez cuando Ignacio lo indique y validá el resultado antes de seguir.
- No ejecutes git add, commit, push, deploy ni acciones destructivas sin autorización expresa. Recordá que un push a main activa el despliegue automático en Vercel.
- No modifiques configuraciones de seguridad ni desactives la validación SSL para resolver errores de instalación.

## Validación antes de publicar
- Para cambios de código, comprobá según corresponda: `npx tsc --noEmit`, `npm run lint` y `npm run build` antes de proponer un commit.
- Si alguna validación falla, informá el error concreto y no avances con la publicación.
- Cuando el cambio afecte la interfaz, pedí verificación visual local con `npm run dev` y `http://localhost:3000`.
- No ejecutes validaciones costosas repetidamente si no hubo cambios relevantes desde la última ejecución.

## Contexto del proyecto
- Proyecto: Sendero Kaori, marca independiente de bienestar natural. Just es una de sus líneas de productos, no la identidad completa de la marca.
- Tecnologías: Next.js con App Router, TypeScript y Tailwind CSS.
- Directorio local: `C:\Proyectos\kaori`.
- Catálogo: Google Sheets, leído por `data/site.ts`. Los cambios en la hoja no requieren commit ni deploy; las nuevas imágenes y los cambios de código sí.
- Venta asistida por WhatsApp: no incorporar carrito ni pagos en línea en la V1.
- Rituales y orden: Mañana, Pausa, Bienestar, Descanso. Cada producto pertenece a un único ritual.
- Combos: mínimo dos productos, descuento por producto y tope del 20 %. No modificar esta lógica sin autorización.
- No reintroducir funcionalidades descartadas o postergadas, como blog, `/sumate`, Supabase o analítica, sin una decisión nueva.

## Identidad y contenido
- Mantener estética minimalista cálida y editorial, inspirada en la simplicidad japonesa.
- Paleta: salvia `#A8B39E`, marfil `#F7F4EE`, arena `#EFE7DB`, carbón `#2D2D2D`, gris piedra `#8C8B88`; botón principal oliva `#4A5A40`.
- Tipografías: Cormorant Garamond en títulos e Inter en textos.
- Tono: sereno, cercano, claro y sin presión comercial.
- No inventar precios, stock, composición, propiedades, beneficios, testimonios ni datos comerciales.
- No formular afirmaciones curativas, médicas o terapéuticas. Identificar siempre la marca real de cada producto.
- No publicar contenido ficticio como real ni cambiar los identificadores `slug` de productos publicados.
- No guardar secretos, contraseñas ni tokens en archivos del repositorio.

## Formato de respuesta
- Indicá primero el resultado o la conclusión.
- Para análisis: problema, archivos estrictamente necesarios y propuesta mínima. Sin cambios hasta autorización.
- Para ejecución aprobada: archivos modificados, validaciones realizadas y cualquier pendiente o error.
- Si algo no fue comprobado, decilo expresamente; no afirmes que una prueba pasó si no se ejecutó.
