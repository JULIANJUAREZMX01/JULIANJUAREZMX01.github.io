**Fecha de corte:** 24 de diciembre de 2026 · Cancún, Quintana Roo  
**Método:** DACC (Decidir, Archivar, Construir, Cerrar)  
**Estado:** dos vitrinas desplegadas y probadas en GitHub Pages; catálogo de demostración y puesta en producción comercial pendientes de validación.

### 1. Planteamiento

Tortas No Identificadas (TNI) es una cocina fantasma orientada a antojos rápidos y abundantes. La incorporación de Repostería Aurora amplía la propuesta con producción artesanal. El reto no es solamente diseñar una web: consiste en conectar decisiones de negocio, oferta real, experiencia digital, presentación física, entrega y seguimiento operativo.

**Objetivo:** construir un sistema de venta replicable, con dos identidades comerciales, una fuente compartida de catálogo y procedimientos que permitan vender únicamente aquello que puede prepararse y entregarse en buenas condiciones.

**Restricciones:** equipo reducido; operación móvil; disponibilidad variable de insumos; presupuesto acotado; coexistencia con plataformas de delivery; evitar confundir hipótesis, prototipos y resultados reales. No publicar datos privados, secretos ni métricas sin evidencia.

### 2. Mapa de capacidades y arquitectura

```text
 Cliente
   ├─ TNI   /tni-bajontime/  ───────┐
   └─ Aurora /tni-aborol/    ───────┤
          GitHub Pages + CI/CD     │
                                   ▼
                      API compartida de catálogo
                      (backend gestionado en Sites)
                                   │
                           Catálogo de demostración

 Operación física  ←→  responsables de tienda y producción
      ├─ Validación de disponibilidad y fichas
      ├─ Preparación, empaque y despacho
      └─ Gestión de pedido en plataforma de delivery

 Puente físico-digital
      ├─ Identidad circular y coleccionable por categoría
      └─ QR funcional de contacto → WhatsApp del negocio

 Pendiente: conciliación del catálogo real, pagos y
 automatización de sincronización con marketplaces.
```

La capa pública consta de dos repositorios independientes con artefactos estáticos compilados y pipelines de despliegue. El backend y los datos siguen en la plataforma gestionada original; la copia en GitHub **no es el código fuente completo ni una migración de la base de datos**. Ambas vitrinas consultan el catálogo compartido. En la verificación se comprobó la lectura de productos y el comportamiento de agregar y retirar del carrito; no se generó un pedido real ni se procesó un cobro.

La tienda en Uber Eats es un canal operativo separado. Los marketplaces no se sincronizan automáticamente con las vitrinas. No se ha confirmado la reactivación de campañas ni la publicación de nuevas fichas desde la cuenta de administración.

### 3. Registro de decisiones arquitectónicas (ADR)

| ID | Estado | Decisión y fundamento | Consecuencia / condición de cierre |
|---|---|---|---|
| TNI-ADR-001 | Adoptada como estrategia de catálogo | Separar los productos reproducibles de ideas de investigación. Priorizar la capacidad artesanal existente y contrastar alternativas de mercado. | Evita ofrecer recetas aún no probadas. Toda alta requiere receta, costo, porción, disponibilidad y foto fiel. |
| TNI-ADR-002 | Adoptada para organización | Seis categorías operativas: bebidas, tamales, guajolotas, chilaquiles, banderillas galácticas y Bajones de mi panadero. | Clasificación consistente entre catálogo, preparación, empaque y marca. Confirmar correspondencia con el menú vigente. |
| TNI-ADR-003 | Implementada y verificada en demo | Dos vitrinas estáticas en repositorios independientes, manteniendo una API compartida en lugar de duplicar el catálogo. | Despliegues reversibles y menor duplicación; dependencia del backend gestionado. Migrar el código fuente es una tarea distinta. |
| TNI-ADR-004 | Implementada en despliegue | GitHub Actions valida artefactos y rutas y publica en Pages. | Dos pipelines exitosos; cambios futuros deben revisar rutas, carrito, accesibilidad y estado de backend. |
| TNI-ADR-005 | Arte de prueba entregado | Sistema visual modular: seis pares de stickers circulares, uno decorativo y otro de contacto QR; nombre, identidad y acento por familia. | 12 archivos individuales; QR verificado digitalmente. Validar escaneo físico y aprobación de imprenta antes de tiraje. |
| TNI-ADR-006 | Propuesta operativa | Comprar empaques genéricos aptos para alimentos, adaptar el formato al producto y separar salsa o crema cuando afecta la textura. | Menor inversión inicial en impresión; validar capacidad, ventilación, derrames, temperatura y costo por pedido. |
| TNI-ADR-007 | Pendiente | Controlar existencias y publicar productos con precio, gramaje neto, alérgenos, fotografía y disponibilidad aprobados por producción. | No promover un catálogo de demostración con unidades o precios inconsistentes. Requiere validación previa a venta real. |
| TNI-ADR-008 | Pendiente | Integrar pagos y automatización con marketplaces solamente con acceso autorizado, pruebas y conciliación. | No atribuir ventas ni pagos al prototipo hasta verificar el ciclo de pedido y cobro real. |

**Alternativas descartadas o postergadas:** duplicar la base de datos para cada marca; publicar directamente recetas experimentales; comprar empaques impresos antes de comprobar cantidades y costos; mezclar la función decorativa con la función QR en un solo diseño obligatorio. Las decisiones se pueden revisar a partir de evidencia operativa.

### 4. Arquitectura de producto

| Familia | Propuesta / alcance |
|---|---|
| Bebidas | Presentaciones selladas y estables para reparto; confirmar disponibilidad antes de aceptar cada pedido. |
| Tamales | Variedades aprobadas por la tienda, con identificación clara y preparación térmica adecuada. |
| Guajolotas | Torta de tamal, con pan y relleno disponibles; empaque de tamaño adecuado. |
| Chilaquiles | Totopos, salsa y complementos; preservar textura manteniendo componentes separados cuando proceda. |
| Banderillas galácticas | Producto caliente en charola ventilada y salsa cerrada. |
| Bajones de mi panadero | Panqué de plátano mediano/grande, bizcocho de vainilla, besos de nuez y galletas de mantequilla naturales o decoradas. |

La exploración culinaria incluye besos de limón, pay estilo Belice de crème brûlée, helado frito, delicias turcas y galleta dulce-salada con botanas. Son hipótesis para pruebas de producción y diferenciación, no productos aprobados. El análisis competitivo inicial utilizó catálogos públicos; las coincidencias y ausencias deben confirmarse para cada zona y horario antes de afirmar exclusividad.

### 5. Diseño y evidencia visual

La primera línea visual se reformuló a partir de la retroalimentación: del formato rectangular a un sello circular; del amarillo dominante a una paleta nocturna con variantes cálidas. Se mantuvo una pareja de mascotas, fantasma chef y marciano, como símbolo de las cocinas fantasma.

Sistema cromático: negro carbón y verde bosque como base, blanco ceniza para contraste, rojo chile para intensidad y acentos amarillo maíz, naranja tostado y caramelo por categoría. La comida ilustrada conserva tonos cálidos para distinguirla del fondo. Es una hipótesis de comunicación visual respaldada por investigación sobre contraste y representación de alimentos; no una garantía de aumento del apetito o conversiones.

- **Decorativo:** identificador, mascota, familia, numeración y diseño coleccionable.
- **Contacto:** marca, familia, código QR en negro sobre blanco y zona libre mínima de cuatro módulos. El número comercial aparece en los archivos de imprenta entregados a la tienda; se omite de este documento público.
- **Matriz:** seis familias × dos variantes = 12 diseños. Exportados en PNG de 1181 × 1181 píxeles, 300 ppp, diámetro nominal de 10 cm y PDF con guía circular.
- **Verificación:** comparación de módulos del QR en las seis imágenes y decodificación de la misma URL de WhatsApp; pendiente escaneo físico de muestra.
- **Fotografía:** se generaron visualizaciones de línea de repostería y alternativas de iluminación, encuadre y empaque, partiendo de referencias reales. Son imágenes de concepto hasta que el responsable de producción confirme su fidelidad.

### 6. Modo de operación (SOP propuesto)

1. **Apertura y abastecimiento.** Contabilizar inventario de bolillo/telera, tamales, totopos, salsas, crema, quesos, bebidas, rellenos y empaques. Restar existencia al objetivo de pedidos y comprar solamente faltantes.
2. **Ficha antes de habilitar:** nombre, ingredientes y alérgenos, porción neta, número de piezas, costo de insumos, empaque, margen, precio de plataforma, foto y cantidad disponible. Validar con la persona responsable de producción. Las medidas de muestras en báscula no equivalen automáticamente al gramaje neto.
3. **Recepción del pedido:** comprobar artículos, variantes y existencias. Si falta algún artículo, contactar al cliente por el canal permitido, ofrecer sustitución y esperar aceptación antes de sustituir.
4. **Preparación:** asignar estación, preparar porciones, separar componentes y comprobar estado del producto conforme a procedimientos de higiene y temperatura aplicables. Calientes y fríos deben conservarse y transportarse correctamente.
5. **Empaque:** guajolota/torta en caja ventilada con papel antigrasa; chilaquiles en recipiente rígido con tapa y salsa aparte; tamal en envoltura alimentaria; banderilla en charola ventilada; bebidas cerradas; panqué en molde de aluminio con tapa y galletas/besos en bolsas aptas para alimento. Colocar material promocional separado; no en contacto con el alimento.
6. **Control de salida:** revisar cada componente, etiquetas, sellado, bolsa y correspondencia con el pedido. Marcar listo únicamente cuando se encuentre preparado y empacado.
7. **Entrega y aprendizaje:** registrar faltantes, sustituciones consentidas, tiempos y devoluciones. Ajustar preparación, stock y fichas con datos; aplicar el método DACC a cambios posteriores.

### 7. Ejecución y verificación

| Fase | Evidencia de resultado | Estado de corte |
|---|---|---|
| Decidir | Segmentación de catálogo y decisiones ADR; distinción entre factibilidad e hipótesis. | Documentado |
| Archivar | Fichas, imágenes de concepto, guía de empaque, registro de decisiones. | Material de trabajo entregado |
| Construir | Vitrinas independientes, rutas públicas, CI/CD, 12 diseños y QR. | Demo digital desplegada |
| Cerrar | Consulta del catálogo y prueba de carrito en ambas páginas; comprobación digital del QR. | Pruebas de demo superadas; cierre comercial pendiente |

**Indicadores comprobados:** 2 vitrinas públicas, 2 repositorios, 2 pipelines de publicación exitosos, 6 categorías y 12 diseños de stickers. No se atribuyen pedidos, retorno de inversión, ingresos, porcentajes de conversión ni métricas de ahorro a este proyecto sin evidencia.

**Criterios de aceptación para la siguiente etapa:** catálogo real reconciliado y aprobado por producción; pesos netos y alérgenos confirmados; precios revisados; inventario/horario vigente; prueba física del QR; verificación de empaques y simulación de entrega; acceso de administración recuperado; prueba autorizada de un flujo de pedido completo y conciliación de pago antes de promocionar compra directa.

### 8. Referencias verificables

- [Vitrina TNI (demo)](https://julianjuarezmx01.github.io/tni-bajontime/)
- [Repositorio TNI](https://github.com/JULIANJUAREZMX01/tni-bajontime)
- [Ejecución de GitHub Actions TNI](https://github.com/JULIANJUAREZMX01/tni-bajontime/actions/runs/51637693529)
- [Vitrina Aurora (demo)](https://julianjuarezmx01.github.io/tni-aborol/)
- [Repositorio Aurora](https://github.com/JULIANJUAREZMX01/tni-aborol)
- [Ejecución de GitHub Actions Aurora](https://github.com/JULIANJUAREZMX01/tni-aborol/actions/runs/51638585090)
- [Investigación de atención visual en envases](https://pmc.ncbi.nlm.nih.gov/articles/PMC10092796/)

---

**Alcance público:** caso de estudio de diseño, arquitectura y operación con asistencia de herramientas de IA, bajo decisiones y validación humana. Se excluyen credenciales, información de clientes, capturas de administración, cifras financieras no confirmadas y datos personales.
