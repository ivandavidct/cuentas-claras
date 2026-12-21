# Cuentas Claras · v2.2.0

Aplicación web para registrar gastos en pesos mexicanos, controlar cortes y saldos de tarjetas, repartir pagos mensuales y consultar el histórico. Funciona sin conexión después de la primera carga correcta. La sincronización mediante un repositorio privado de GitHub es opcional.

## Actualizar desde la versión 2.0 o 2.1

1. Descarga un respaldo JSON de cada dispositivo desde Ajustes. Guarda las copias con nombres distintos fuera del sitio. Espera a que termine la sincronización si usas GitHub.
2. Cierra las pestañas de la aplicación. Extrae **Cuentas Claras v2.2.zip**. En el repositorio de la aplicación reemplaza `index.html`, `sw.js` y `README.md` en la misma ubicación. En GitHub usa **Add file → Upload files** y guarda con **Commit changes**. Conserva el repositorio privado de datos.
3. Al terminar la publicación, abre la dirección habitual con internet en la PC y en Android. Verifica que Ajustes indique **v2.2.0**. Si queda la versión previa, cierra y vuelve a abrir. Mantén la instalación, el perfil y los datos de Chrome.
4. Comprueba tu histórico y actualiza todos tus equipos antes de registrar pagos nuevos. La versión anterior desconoce los nuevos tipos de registro. Para recuperar cambios de otro equipo usa **Ajustes → Sincronizar ahora**.

## Cómo registrar un servicio con tarjeta

1. Configura el día de corte y el día límite en **Tarjetas**. Por ejemplo, corte el 25 y pago el 10.
2. En **Mensuales → Agregar pago**, guarda Netflix por $299 con esa tarjeta. El día de cargo es cuando se cobra la suscripción. Si el cargo ocurre el 20 de diciembre, queda en el corte del 25 de diciembre con vencimiento el 10 de enero.
3. Cuando aparezca el cargo en el banco, pulsa **Registrar cargo** y confirma la fecha real. Si ya lo anotaste en Gasto, revisa el movimiento antes de volver a registrarlo. La app avisa si coinciden tarjeta, fecha e importe entre Gasto y Mensuales.
4. En **Resumen → Saldo por corte → Ver corte**, abre el desglose. Con otra compra de $101 en el mismo periodo, el acumulado será de $400. Si abonas $150 en Tarjetas quedarán $250. Cada gasto se contabiliza una sola vez.

En Gasto se muestran 35 días de próximos pagos y en Resumen se muestran 60, además de los vencidos. Los mensuales de crédito pendientes de registrar aparecen aparte. Los movimientos con fecha futura y las cuotas previstas se distinguen en el estimado. Para un corte ya liquidado o fuera de ese plazo usa **Tarjetas → Consultar otro corte**.

## Borrar o recuperar

- **Gasto → Movimientos de hoy** o **Histórico**. Abre el movimiento, pulsa **Borrar gasto** y confirma **Mover a la papelera**. Si era de un mensual, se indica qué mes se quitará. En compras a meses puedes borrar una sola cuota.
- **Mensuales → Borrar → Borrar solo este mes** quita el mes seleccionado, su cargo y sus cobros relacionados. En un plan a plazos se recalcula el saldo. Los demás meses siguen disponibles.
- **Mensuales → Borrar → Borrar la serie** retira las repeticiones sin actividad, incluidas las futuras. Los meses con pagos, cobros o tu parte marcada se conservan. Para quitar también uno de ellos, bórralo por separado.
- Pulsa **Deshacer** al momento o entra en **Ajustes → Papelera → Restaurar**. Los registros borrados se excluyen de las listas, el CSV y los cálculos. El respaldo JSON y la sincronización conservan la información para recuperarlos. **Anular** mantiene el gasto consultable en **Ver anulados**.
- Borrar un gasto conserva los abonos al banco y los totales confirmados en **Conciliar**. Si ya confirmaste un estado de cuenta, revisa la diferencia contra los cargos. Los eventos ya importados en calendarios externos se gestionan en ese calendario.

## Compras entre personas

- **Gasto → ¿Quién pagó? → Yo · compra compartida**. Captura el total y el número de participantes incluyéndote. Escribe un nombre distinto por persona. Se reparte en partes iguales, con los centavos sobrantes asignados por orden empezando por ti. Cuando pagas con tarjeta el cargo es el total y tu gasto personal es tu parte.
- **Otra persona · le debo**. Captura la cantidad que tú debes y el nombre de quien pagó. Tu gasto cuenta en la fecha original. Desde **Gasto → Compras entre personas**, abre la compra y anota los pagos en efectivo o con tu tarjeta. La tarjeta recibe cada cargo en la fecha del pago.
- En el mismo panel se consultan fechas, importes, acumulados, pendientes y cuentas liquidadas. Puedes anular un cobro o pago equivocado. Para corregir una compra entre personas, anúlala desde Histórico y vuelve a capturarla junto con sus pagos. Anularla excluye sus pagos vinculados y restaurarla los recupera.

## Mensuales

**Ya pagué mi parte** registra tu estado individual para el mes seleccionado. **Registrar cargo** en crédito o **Marcar pagado** en efectivo y débito registra el servicio completo. Los reembolsos de terceros se registran aparte. Solo el pago del servicio reduce la deuda del plan.

En **Agregar pago** o **Editar**, escribe la cuota en **Monto mensual** y abre **Deuda a plazos**. Introduce el total original y, si corresponde, la cantidad ya pagada que aún no figura en la app. Los pagos registrados de ese mensual se suman automáticamente. Si el saldo es menor a la mensualidad se ofrece el importe restante. Evita registrar el mismo plan en Mensuales y en Compras a meses de Tarjetas.

## Inicio en Android

La app carga los registros locales antes de sincronizar. En Ajustes, **Inicio local** mide la apertura de la base y el primer renderizado de la aplicación, sin contar la descarga de la página ni la sincronización. Si se demora la apertura del almacenamiento, cierra otras pestañas del sitio y usa **Reintentar**. Evita borrar los datos de Chrome.

## Actualizar desde la versión 1

1. **Antes de actualizar**, entra en Ajustes desde el botón de estado de cada dispositivo. Descarga el respaldo JSON del teléfono y de cada PC. Ponles nombres distintos y guárdalos en privado. El CSV sirve para consultar gastos y carece de parte de la información necesaria para restaurar.
2. Cierra las pestañas antiguas. Actualiza los archivos de la aplicación **en la dirección habitual**. Mantén el sitio, el navegador, el perfil y el almacenamiento existentes. Evita borrar los datos del sitio, desinstalar la app o abrir el HTML directamente desde el ZIP.
3. Con internet, abre de nuevo la app en cada dispositivo. Comprueba en Ajustes que figure **v2.2.0**. La caché de la versión 1 puede mostrar la página antigua en la primera apertura. Si ocurre, cierra y vuelve a abrir. Evita registrar cambios con versiones distintas en los equipos.
4. La primera vez que la versión 2 encuentra documentos locales de la versión 1, guarda una copia en el dispositivo. En Ajustes verás **Antes de actualizar · JSON**. Si falta espacio, puedes consultar y descargar tus datos. Libera espacio sin borrar el almacenamiento de este sitio y vuelve a abrir.
5. Comprueba el último gasto, un mes anterior y el saldo de cada tarjeta. Si usas la copia privada, pulsa **Sincronizar ahora** en cada equipo y vuelve al primero para recoger los cambios del último. Resuelve los avisos de **Revisar gastos** o **Revisar datos**. Conserva los respaldos originales aunque todo cuadre.

### Qué ocurre con los registros antiguos

- Los pagos antiguos con importe conocido se aplican por ese importe al mes de vencimiento. Si no se anotó una cantidad, se conserva la declaración de pago y se indica que el importe se desconoce. Usa **Tarjetas → Consultar otro corte** para revisar un periodo cerrado.
- La versión anterior podía guardar solo tu parte de un gasto compartido. El detalle del corte avisa cuando encuentra un cargo mensual sin total confirmado. Comprueba el estado de cuenta y corrige el cargo en Histórico, o usa **Corregir solo este mes** en Mensuales. Si falta el movimiento completo, revisa el periodo con **Conciliar**.
- Las cuotas y los repartos anteriores se conservan a partir de los datos disponibles. Las ediciones anteriores a esta actualización que ya hubieran sobrescrito información solo se pueden contrastar con una copia previa u otra fuente.

## Uso diario

| Sección | Para qué sirve |
|---|---|
| Gasto | Capturar un importe, categoría, fecha y medio de pago. La vista previa ayuda a comprobar importes como `1,234.56` y `1.234,56`. |
| Histórico | Buscar por texto o importe, filtrar sin asignar, editar, mover, anular y recuperar movimientos. Descarga el CSV para consultar la parte personal y el cargo a la tarjeta. |
| Tarjetas | Consultar el intervalo, los cargos, el total estimado o confirmado, los abonos y el pendiente. Los cortes vencidos quedan visibles hasta aclararlos. |
| Mensuales | Registrar el pago, repartirlo y anotar reembolsos por persona. Un cobro parcial conserva la fecha y lo que falta. |
| Resumen | Comparar gastos a la misma altura del mes, revisar la proyección, los compromisos y los reembolsos pendientes. |
| Ajustes | Hacer copias, combinar respaldos, recuperar archivados, configurar categorías y presupuestos y exportar recordatorios al calendario. |

### Gastos compartidos y abonos

Para una compra de $900 que divides entre tres y cargas íntegra a tu tarjeta, registra el servicio en **Mensuales** con ese total. Agrega a los dos participantes, incluye tu parte, elige la tarjeta y marca el pago con la fecha real del cargo.

| Movimiento | Gasto personal | Por cobrar | Pendiente de la tarjeta |
|---|---:|---:|---:|
| Compra | $300 | $600 | $900 |
| Recibes $300 de una persona | $300 | $300 | $900 |
| Abonas $250 a la tarjeta | $300 | $300 | $650 |

- Un **reembolso** de otra persona reduce lo que te debe. Una **devolución directa a la tarjeta** se registra en el corte correspondiente desde Registrar abono, con la casilla de devolución.
- El **mes de vencimiento** identifica el periodo. El cálculo excluye la fecha del corte anterior e incluye la del corte actual. Cada mes se usa el día configurado, limitado al último día que exista.
- En **Conciliar**, escribe el importe del estado antes de descontar los abonos que ya registraste en la app. Puedes ajustar el día de corte y el vencimiento dentro de sus meses correspondientes. El cierre corregido también delimita el inicio del periodo contiguo. La cifra calculada con tus registros es un estimado.
- Un pago futuro queda programado. Cuando se aplique, usa **Historial de pagos → Confirmar hoy**. Para registrar otra fecha efectiva puedes anularlo y capturar el movimiento con la fecha correcta. La app registra operaciones que tú realizas por separado.
- Usa **Liquidar** solo cuando hayas pagado el saldo restante. Si dos movimientos tienen el mismo importe y fecha, revisa el aviso de posible duplicado antes de anular cualquiera.
- En compras a meses, las cuotas transcurridas se calculan por calendario. Revisa una cuota desde Histórico para corregir solo esa fecha o cantidad. Al archivar puedes conservar la cuota actual.

## Copias y sincronización

Los datos se guardan en IndexedDB en el navegador. El JSON de respaldo incluye los documentos de la aplicación, sin el token de acceso. Guárdalo fuera del navegador y trátalo como información privada. La copia preventiva local comparte el almacenamiento de la app.

**Ajustes → Restaurar desde archivo** valida el respaldo y muestra una comparación por mes antes de combinarlo. Las versiones más recientes por registro prevalecen. Puedes cancelar. Se guarda una copia previa a la última importación. Si cambia la base mientras revisas la vista previa, vuelve a elegir el archivo. Si hay datos ilegibles, descarga el original antes de confirmar una reparación con un respaldo válido. La app mantiene los registros legibles y permite descargar los documentos aislados.

### Usar el teléfono y la PC

1. Prepara un repositorio **privado** para los datos, separado del sitio de la aplicación. La copia usa `datos/cfg.json`, `datos/pagos.json` y archivos mensuales como `datos/m-2026-12.json`.
2. Crea un [token de acceso detallado](https://github.com/settings/personal-access-tokens/new) limitado al repositorio de datos con permiso **Contents → Read and write**. Elige una caducidad y conserva el token en privado.
3. En cada equipo, abre la misma app y usa **Ajustes → Copia en GitHub**. Introduce el repositorio como `usuario/nombre` y el token. Puedes usar un token distinto para cada equipo y renovarlo desde **Renovar acceso**.
4. Si no hay red, los cambios quedan pendientes. La app vuelve a revisar al recuperar conexión. Si ves un error, comprueba el estado de la copia y los documentos indicados antes de cambiar de equipo.

Cada abono se guarda por separado. Un mismo servicio mensual tiene un identificador por mes para evitar duplicados. Si dos equipos editaron el mismo movimiento, prevalece la versión con la marca de tiempo más reciente. Mantén correctos los relojes de los equipos. El token se guarda en este navegador. Desconectar elimina el acceso guardado en este equipo. La revocación del token se gestiona aparte en GitHub.

## Publicar e instalar

Para actualizar un sitio existente, publica en la misma ruta los diez archivos de la distribución. Si usas GitHub Pages por primera vez, usa un repositorio separado de tus datos y configura Pages para servir la carpeta donde quede `index.html`.

```text
index.html
sw.js
manifest.webmanifest
README.md
icons/icon-192.png
icons/icon-512.png
icons/maskable-512.png
fonts/bricolage.woff2
fonts/hanken.woff2
fonts/LICENCIAS.txt
```

Mantén fuera del sitio los informes, las pruebas, los ZIP y cualquier respaldo o credencial. Abre la dirección HTTPS del sitio en el teléfono y usa la opción de instalar o agregar a la pantalla de inicio. Revisa que la app vuelva a abrir sin conexión antes de depender de ella.

En Ajustes también puedes exportar eventos al calendario. Los de tarjetas y mensuales cubren el mes actual y los doce siguientes. Actualiza la exportación al modificar fechas y revisa posibles duplicados o repeticiones antiguas en tu calendario.

## Licencias

Bricolage Grotesque y Hanken Grotesk se distribuyen bajo SIL Open Font License 1.1. Consulta `fonts/LICENCIAS.txt`.
