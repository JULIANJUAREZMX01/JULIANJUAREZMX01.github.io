## El pedido que cambió mi diseño

Una noche entró un pedido de guajolota y chilaquiles. Teníamos tamales. Faltaban el bolillo y un recipiente para enviar los chilaquiles. Ahí encontré el primer problema de diseño. ¿Qué significa que un producto esté disponible cuando la cocina solo tiene parte de lo necesario para entregarlo?

En Cancún asumí el papel de **bróker operativo de tiendas**. Definí qué puede prometer cada marca, qué debe reservar la cocina y cómo comprobar cuánto dejó cada pedido. Apliqué ese modelo al diseño de TNI, Aurora, Aborol y Cruzito City. Es un proyecto independiente de operación comercial y desarrollo de software. Uber Eats es uno de los canales de venta.

**Corte del 27 de diciembre de 2026.** TNI cuenta con operación documentada en Uber Eats. Las otras tres marcas están en distintas etapas de habilitación. La publicación web de las dos demos iniciales está verificada. La sincronización de pedidos y el cobro centralizado siguen en diseño.

### Cuatro marcas, cuatro decisiones de apertura

| Marca | Qué vende | Qué verifico antes de habilitar la venta |
| --- | --- | --- |
| TNI | Tamales y guajolotas | Queda por revisar el menú de 44 entradas. Al abrir, separo los modificadores de los productos y cuento tamales por lote, pan, salsas y empaques. |
| Aurora | Repostería individual y panqués enteros | El alta está registrada. Queda por validar el acceso, pesar sin empaque y aprobar receta, alérgenos, foto y costo de cada pieza. |
| Aborol | Dúos y cajas de merienda | Los seis paquetes propuestos consumen existencias de Aurora. Verifico la composición de cada caja, el costo del empaque y el alta del canal. |
| Cruzito City | Banderillas, sándwiches y combos | Hay seis propuestas. Faltan pruebas de porción, capacidad por turno, insumos, operador y alta del canal. |

En el menú de las cuatro marcas, la sección **Equipo** debe permitir cambiar de tienda. Cada ficha conserva su marca, categorías, variantes, foto, ingredientes, alérgenos, peso neto, empaque, precio por canal y modalidades de entrega. Un canal pendiente permanece sin botón de compra.

### Dos escaparates compiten por una pieza

Aurora vende rebanadas sueltas. Aborol incluye una rebanada y un bizcocho de vainilla en su Dúo Merienda. Si queda una rebanada y entran ambos pedidos, solo puedo aceptar uno. Diseñé una reserva conjunta por lote para que cada marca consulte las mismas unidades físicas.

| Momento de la simulación | Rebanadas libres | Bizcochos libres | Decisión |
| --- | ---: | ---: | --- |
| Apertura | 1 | 2 | Puedo ofrecer una rebanada o un dúo. |
| Aurora reserva la última rebanada | 0 | 2 | Pauso el dúo. Los bizcochos siguen disponibles. |
| Aurora cancela antes de preparar | 1 | 2 | Libero la reserva una vez. |
| Aborol reserva y entrega el dúo | 0 | 1 | Descuento las dos piezas y cierro la reserva. |

El control parte de un conteo manual. **Disponible = existencia física − reservas activas.** El límite de cada paquete lo fija el componente que primero se agota. Solo convierto un panqué entero en rebanadas al cortarlo y registrar el rendimiento real.

Al comparar catálogos encontré otro riesgo. En una versión, `ABO-001` identifica una rebanada. En otra, `ABO-01` identifica un dúo. Eliminar los ceros haría coincidir dos productos distintos. Conservo el código como texto, comparo recetas y exijo una equivalencia revisada antes de importar.

### El pedido, desde el turno hasta el cierre

1. **Abrir.** El responsable confirma marca, rol, horario local, capacidad y empaques. El turno de referencia de TNI empieza a las 21:00 y termina a las 11:00 del día siguiente. Si falta pan, se puede pausar la guajolota y mantener la venta de tamales.
2. **Recibir.** Registro tienda, canal, folio externo, hora, variantes, cantidades, importe y modalidad de entrega. El folio junto con la tienda y el canal permite detectar un pedido repetido.
3. **Aceptar.** Verifico todos los componentes antes de reservar. Si uno falta, se detiene el pedido sin apartar el resto. Una sustitución requiere la respuesta del cliente por el canal correspondiente.
4. **Preparar y empacar.** Cocina registra el inicio, revisa porciones, separa salsas y coteja la bolsa con el folio. Solo entonces marca el pedido como listo.
5. **Entregar o cancelar.** La entrega consume las piezas reservadas. Una cancelación libera lo recuperable, registra la merma y abre una revisión si hubo cobro. El estado del pago se mantiene separado del estado de cocina.
6. **Conciliar.** Comparo lo vendido con la liquidación del canal, documento diferencias y ajusto la siguiente apertura. Conservo el precio original de cada pedido aunque mañana cambie el menú.

### Automatizaciones y controles manuales

| Proceso | Estado al corte | Cómo se comprueba |
| --- | --- | --- |
| Publicación de las dos demos | Automatizada con GitHub Actions | Las ejecuciones de [TNI](https://github.com/JULIANJUAREZMX01/tni-bajontime/actions/runs/51637693529) y [Aurora](https://github.com/JULIANJUAREZMX01/tni-aborol/actions/runs/51638585090) documentan la publicación. Se probaron catálogo y carrito. |
| Inventario y margen | Hojas de control con captura manual | Contrasto lotes, composición de paquetes, reservas y costos con la cocina. La reserva simultánea en servidor sigue pendiente. |
| Panel central | Especificado | Operación reúne turnos, pedidos y faltantes. Catálogo gestiona fichas y canales. Rentabilidad compara la contribución por marca. Se propone acceso por rol y tienda. |
| WhatsApp | Flujo definido | El carrito prepara un mensaje con marca, folio, partidas, entrega y total. El cliente revisa y envía. Abrir el chat deja el pedido pendiente. |
| Uber Eats | Gestión manual documentada en TNI | La importación automática requiere permisos y pruebas. Un folio capturado a mano y luego importado debe generar una sola orden. |
| Stripe | Diseño para venta directa | Una cuenta receptora por validar, con desglose por tienda. Quedan pendientes las pruebas y la autorización de cobros reales. |

### Cobros directos y margen por canal

Para la venta directa propuse que el servidor recalcule el total, compruebe la reserva y vincule cada intento de pago con tienda, pedido, importe y moneda. Las claves permanecen en el servidor. Antes de marcar un pago como recibido, el sistema debe verificar la firma de la notificación de Stripe y cotejar sus datos. Si llega dos veces, se registra una vez. Un cobro tardío tras una cancelación pasa a revisión.

Los pedidos cobrados por la plataforma se concilian con su propia liquidación. **Una orden de Uber Eats nunca debe generar un segundo cargo en Stripe.** En ambos canales registro descuentos del comercio, comisiones, empaque, producción y otros costos variables. Comparo el depósito con los ajustes, créditos y retenciones por separado.

**Ejemplo ilustrativo en MXN.** Sobre una venta de $150 con $10 de descuento del comercio, quedan $140. Al descontar $35 de cargos, $48 de ingredientes y $7 de empaque, la contribución es $50, equivalente al 35.7 % de la venta después del descuento. Todavía faltan los gastos fijos. Cada canal requiere sus propios datos.

### Cuándo considero cerrado el piloto

Aplico mi método **DACC**. Decido qué puede venderse, archivo la receta y su evidencia, construyo el flujo y cierro al verificar la entrega y el margen. Las sugerencias de IA pasan por revisión humana antes de cambiar precios, publicar productos o comprometer presupuesto.

- **Catálogo.** Comprobar desde el móvil las cuatro rutas, los enlaces de contacto y el cambio de turno a medianoche. Contrastar cada ficha activa con el producto físico.
- **Concurrencia.** Lanzar dos solicitudes por la última pieza. Solo una se acepta. Repetir una cancelación debe liberar una única unidad.
- **Pagos.** En pruebas, repetir una notificación, alterar el importe esperado y tramitar un reembolso. El sistema debe detectar el duplicado, aislar la discrepancia y atribuir la devolución a su tienda.
- **Operación.** Exigir por marca cinco entregas consecutivas sin cancelaciones evitables, existencias negativas ni pedidos marcados listos antes del empaque. Revisar el margen antes de proponer anuncios o promociones 2×1.

Estos son criterios de aceptación del piloto. La evidencia publicada de la primera etapa cubre las vitrinas y su despliegue.
