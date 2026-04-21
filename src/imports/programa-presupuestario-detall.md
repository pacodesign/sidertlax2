Detalle de cada Programa Presupuestario: Al darle click a un Programa se lleva al usuario a una página de detalle. Esta página para el caso tipo empty state debe darle al usuario la posibilidad de registrar un indicador.   Para los casos donde ya haya indicadores dados de alta, se muestra un listado de los indicadores. 

Tarjeta de información del sistema (solo lectura)
Mostrar una tarjeta con información cargada automáticamente desde el sistema.
Campos (solo lectura):
* Ramo
* Clave de Dependencia
* Nombre de Dependencia
* Clave del Programa Presupuestario
* Nombre del Programa Presupuestario
La tarjeta debe utilizar el mismo estilo visual de tarjetas informativas usadas en otros módulos del sistema.

Listado de Indicadores
Debajo de la tarjeta de información crear una sección titulada:
Listado de Indicadores
Crear una tabla estructurada donde el usuario pueda registrar los indicadores.
Columnas:
1. Número
2. Nombre del Indicador
3. Descripción
4. Unidad Administrativa Responsable
5. Estado
6. Acciones
Permitir máximo 10 indicadores.
Agregar un botón primario arriba de la tabla:
+ Agregar indicador (sólo para los casos con 9 indicadores o menos)
Al hacer clic se debe crear un nuevo registro de indicador.

Estados del Indicador
Cada indicador debe mostrar una etiqueta de estado (tag):
* Borrador
* Completo
* Pendiente de envío
* Observado
* En revisión
Usar etiquetas de estado con colores consistentes con el sistema.

Acciones por fila
Cada fila debe permitir las siguientes acciones:
* Editar ficha
* Ver ficha
* Eliminar indicador
Usar botones con iconos consistentes con el design system existente.

Pantalla 3 — Ficha Técnica del Indicador
Cuando el usuario haga clic en Editar ficha, abrir la página de Ficha Técnica del Indicador.
Título de la página:
Ficha Técnica del Indicador
Estructurar la página en secciones claras.

Sección 1 — Identificación del Indicador
Campos:
* Nombre del indicador
* Descripción del indicador
* Unidad administrativa responsable

Sección 2 — Definición del Indicador
Campos:
* Objetivo del indicador
* Método de cálculo
* Unidad de medida
* Frecuencia de medición
Utilizar campos de formulario consistentes con los componentes existentes del sistema.

Sección 3 — Referencia MIR (Opcional)
Agregar una sección titulada:
Referencia MIR (informativo)
Campos:
* Fin
* Propósito
* Componente
* Actividad
Estos campos deben ser opcionales y mostrarse como referencia informativa.

Botones de acción
Al final del formulario agregar los botones:
* Guardar borrador
* Guardar y regresar al listado

Revisión de Indicadores
Cuando el usuario haya terminado de registrar sus indicadores, crear una sección de revisión.
Título:
Revisión de Indicadores
Mostrar un resumen de todos los indicadores registrados con:
* Nombre del indicador
* Unidad responsable
* Estado
* Acción (editar)

Envío a Validación
Agregar un botón principal:
Enviar a validación
Al hacer clic mostrar un modal de confirmación.
Título del modal:
Enviar indicadores a revisión
Mensaje:
“Los indicadores serán enviados a CGPI para revisión. No podrás editarlos hasta recibir comentarios.”
Botones:
* Cancelar
* Confirmar envío

Observaciones (si el administrador solicita cambios)
Si los indicadores reciben observaciones, mostrar una sección:
Observaciones de CGPI
Mostrar una tabla con:
* Indicador
* Comentario
* Estado
* Acción (Editar y reenviar)

Consideraciones de UX
Incluir los siguientes elementos de experiencia de usuario:
* Indicador visual de progreso mostrando cuántos indicadores se han registrado (ejemplo: 3 de 10 indicadores registrados)
* Jerarquía visual clara entre secciones
* Uso consistente de componentes del sistema
* Fondos neutros con acentos en los colores primarios del sistema
* Formularios claros y fáciles de completar
