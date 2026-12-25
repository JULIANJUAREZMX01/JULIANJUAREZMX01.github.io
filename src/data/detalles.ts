// Detalle por proyecto — narrativa, métricas y evidencia.
export interface Detalle {
  nombre: string;
  kicker: string;
  resumen: string;
  problema: string;
  solucion: string[];
  metricas: { label: string; valor: string }[];
  stack: string[];
  evidencia: string[];
  enlaces: { label: string; href: string }[];
}

export const DETALLES: Record<string, Detalle> = {
  cantabria: {
    nombre: 'Hotel Cantabria · PMS + Web',
    kicker: 'Caso insignia · Sector hotelero',
    resumen: 'Un hotel de 1928 en Tulancingo digitalizado en cuatro días: web multiidioma, PMS operativo, ocho QRs físicos y un agente que publica y avisa.',
    problema: 'Ningún proceso digital: reservas por WhatsApp, habitaciones en papel y cero presencia medible en línea. La operación dependía de la memoria del personal.',
    solucion: [
      'Landing estática en CDN con cinco idiomas y funnel de reserva que escribe a la base real.',
      'PMS con permisos por rol (staff con PIN, dueño con visión de cadena) y cola offline.',
      'Cada operación publica los datos a git y despierta al agente para notificar al dueño.',
      'Ocho QRs de marca: fachada, contacto vCard, WhatsApp, WiFi por piso y concierge por habitación.',
    ],
    metricas: [
      { label: 'Días a producción', valor: '4' },
      { label: 'Commits', valor: '329+' },
      { label: 'Decisiones (ADR)', valor: '15' },
      { label: 'Pruebas', valor: '42' },
      { label: 'Servidores propios', valor: '0' },
      { label: 'Calificación vs mercado', valor: '8.7 / 10' },
    ],
    stack: ['Astro', 'TypeScript', 'GSAP + Lenis', 'Base44 (BaaS)', 'GitHub Actions', 'QR / vCard'],
    evidencia: [
      'Repositorio público con ADRs, calendario vivo y CI que bloquea regresiones.',
      'Deploy verificado: landing, /confirmacion/ y /equipo/ responden 200.',
      'Documento de arquitectura DACC con comparativa contra el estándar WordPress.',
    ],
    enlaces: [
      { label: 'Ver el sitio', href: 'https://julianjuarezmx01.github.io/cantabria-pms-demo/' },
      { label: 'Repositorio', href: 'https://github.com/JULIANJUAREZMX01/cantabria-pms-demo' },
    ],
  },
  kynicos: {
    nombre: 'KynicOS · Agentes de IA locales',
    kicker: 'Infraestructura soberana · Operación asistida por IA',
    resumen: 'Asistente operativo de JAJA.DEV con orquestación Python, inferencia local Ollama, canales Telegram y código de búsqueda WASM.',
    problema: 'Automatizar y auditar sistemas sin depender por completo de proveedores externos, preservando contexto entre reinicios.',
    solucion: [
      'Plano de control en Python: sesiones persistentes, habilidades operativas explícitas y abstracción de proveedores de modelos, incluido Ollama local.',
      'Repositorio con módulo wasm-busqueda: frontera de cómputo local independiente de los conectores de mensajería.',
      'Arranque idempotente documentado mediante ADR-033; comandos canónicos de arranque en docs/ARRANQUE.md según ADR-031.',
      'Diseño multiproveedor: la presencia de un conector no demuestra que esté activo en un nodo concreto.',
    ],
    metricas: [
      { label: 'Modelo local', valor: 'Ollama' },
      { label: 'Canal documentado', valor: 'Telegram' },
      { label: 'Arranque', valor: 'Idempotente' },
    ],
    stack: ['Python', 'Ollama', 'WASM', 'Telegram'],
    evidencia: ['El README documenta sesiones, proveedores y habilidades; estado operativo histórico del 6/11/2026, no una prueba de disponibilidad actual.', 'Código público y documentación de arranque disponibles; sin mediciones nuevas de rendimiento ni garantías de disponibilidad.'],
    enlaces: [
      { label: 'Repositorio', href: 'https://github.com/JULIANJUAREZMX01/KynicOS' },
      { label: 'Arranque y arquitectura', href: 'https://github.com/JULIANJUAREZMX01/KynicOS/blob/main/docs/ARRANQUE.md' },
      { label: 'Método operativo DACC', href: '/kynicos/' },
    ],
  },
  mueve: {
    nombre: 'MueveCancún · Ruteo urbano offline-first',
    kicker: 'Movilidad urbana · Edge computing',
    resumen: 'PWA de transporte público en Cancún con Astro, Rust/WebAssembly, almacenamiento IndexedDB y Service Worker.',
    problema: 'Los trayectos de transporte deben consultarse con conectividad móvil intermitente.',
    solucion: [
      'El motor Rust/WASM realiza cálculo de rutas y consultas espaciales; la compilación usa wasm-pack.',
      'El catálogo se descarga y conserva localmente; IndexedDB y el Service Worker permiten persistencia y uso sin red de los recursos previamente disponibles.',
      'La interfaz Astro y Leaflet mantiene rutas y marcadores sobre una superficie simplificada cuando no hay mapa base.',
      'Límite: las teselas Carto y nuevas posiciones compartidas en vivo necesitan conexión; offline-first no significa que todos los servicios funcionen sin red.',
    ],
    metricas: [
      { label: 'Motor', valor: 'Rust + WASM' },
      { label: 'Datos locales', valor: 'IndexedDB' },
      { label: 'Modo offline', valor: 'Con caché previa' },
    ],
    stack: ['Astro', 'Rust', 'WASM', 'TypeScript', 'IndexedDB', 'Service Worker', 'Leaflet'],
    evidencia: ['README: arquitectura del calculador, índice espacial y límites del mapa offline.', 'Repositorio público con scripts de compilación WASM, pruebas y validación de catálogo. No se verificó rendimiento ni disponibilidad del servicio en esta revisión.'],
    enlaces: [
      { label: 'Repositorio y arquitectura', href: 'https://github.com/JULIANJUAREZMX01/MueveCancun' },
      { label: 'Motor de rutas', href: 'https://github.com/JULIANJUAREZMX01/MueveCancun/blob/main/rust-wasm/route-calculator/src/lib.rs' },
    ],
  },
  kalpixk: {
    nombre: 'Kalpixk · SIEM defensivo con WASM',
    kicker: 'Blue Team · DevSecOps · WebAssembly',
    resumen: 'Motor SIEM para inspección y extracción de características de seguridad con Rust/WebAssembly e interfaces WIT, acompañado por herramientas Python.',
    problema: 'Separar el análisis de eventos de seguridad de su entorno de ejecución y facilitar la inspección local.',
    solucion: [
      'Núcleo WASM para procesamiento de eventos y extracción de características en el borde.',
      'Contrato kalpixk.wit: la interfaz kalpixkmonitor recibe wasmevent tipado y exporta extractfeatures como una lista de valores flotantes.',
      'Dashboard estático para consulta de resultados y herramientas Python para análisis complementario.',
      'No se presume aislamiento completo de datos ni capacidad de inferencia GPU en cualquier instalación: dependen del host y configuración.',
    ],
    metricas: [
      { label: 'Interfaz', valor: 'WIT' },
      { label: 'Núcleo', valor: 'WASM' },
      { label: 'Área', valor: 'Blue Team' },
    ],
    stack: ['Rust', 'WASM', 'WIT', 'Python', 'GitHub Actions'],
    evidencia: ['El archivo kalpixk.wit define el contrato de eventos y características; README documenta dashboard y arquitectura.', 'No se repitieron benchmarks del repositorio ni se verificó la disponibilidad operativa de todos los servicios.'],
    enlaces: [
      { label: 'Repositorio', href: 'https://github.com/JULIANJUAREZMX01/Wasm-Kalpixk_IA_DevOps' },
      { label: 'Contrato WIT', href: 'https://github.com/JULIANJUAREZMX01/Wasm-Kalpixk_IA_DevOps/blob/main/kalpixk.wit' },
      { label: 'Arquitectura pública', href: 'https://github.com/JULIANJUAREZMX01/Wasm-Kalpixk_IA_DevOps/blob/main/docs/ARQUITECTURA.md' },
    ],
  },
  pekes: {
    nombre: 'Mis Pekes · Estancia infantil',
    kicker: 'Educación · En migración',
    resumen: 'Sitio para estancia infantil en Cancún: confianza, horarios y servicios en una sola página clara.',
    problema: 'Familias que buscan dónde dejar a sus hijos necesitan respuestas inmediatas y un sitio que cargue rápido.',
    solucion: [
      'Landing con propuesta de valor, programas y datos de contacto visibles.',
      'Diseño cálido y responsivo, sin dependencias pesadas.',
    ],
    metricas: [
      { label: 'Estado', valor: 'Migración a Pages' },
      { label: 'Servidores', valor: '0 al terminar' },
    ],
    stack: ['Astro', 'Tailwind', 'Diseño responsivo'],
    evidencia: ['Archivos de diseño y guía de despliegue documentados.'],
    enlaces: [],
  },
  'nexus-concierge': {
    nombre: 'Nexus Concierge',
    kicker: 'Patrón · Guest journey',
    resumen: 'El patrón de automatización del huésped: del mensaje al servicio, sin intervención manual.',
    problema: 'Cada petición del huésped se pierde entre el chat, el papel y la memoria de quien está en turno.',
    solucion: [
      'Intents que traducen el mensaje en una acción operativa (agua, toallas, mantenimiento).',
      'Registro de la solicitud con dueño, estado y notificación.',
      'Diseñado para correr sobre WhatsApp o web con el mismo motor.',
    ],
    metricas: [
      { label: 'Canal', valor: 'WhatsApp / Web' },
      { label: 'Ahorro por petición', valor: '≈ 3 min' },
    ],
    stack: ['Python', 'Base44', 'WhatsApp Bridge'],
    evidencia: ['Caso de un día completo documentado con datos reales.'],
    enlaces: [],
  },
};
