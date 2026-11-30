export const EMERGENCY_CONTACTS = [
  {
    id: 'serenazgo',
    label: 'Central de Monitoreo',
    phone: '906 609 461',
    telHref: 'tel:+51 906609461',
  },
  {
    id: 'central-municipal',
    label: 'Central Telefónica Municipal',
    phone: '(01) 371-0615',
    telHref: 'tel:+01 371-0615',
  },
  {
    id: 'comisaria-huachipa',
    label: 'Comisaría de Huachipa',
    phone: '(01) 371-1960',
    telHref: 'tel:+01 371-1960',
  },
  {
    id: 'pnp',
    label: 'Policia (105)',
    phone: '105',
    telHref: 'tel:105',
  },
  {
    id: 'bomberos',
    label: 'Bomberos (116)',
    phone: '116',
    telHref: 'tel:116',
  },
  {
    id: 'samu',
    label: 'SAMU (106)',
    phone: '106',
    telHref: 'tel:106',
  },
]

export const NAV_ITEMS = [
  { label: 'Inicio', path: '/' },
  { label: 'Emergencias', path: '/emergencias' },
  { label: 'Servicios', path: '/servicios' },
  { label: 'Noticias', path: '/noticias' },
  { label: 'Atencion Vecinal', path: '/atencion-vecinal/reporta' },
  { label: 'Municipalidad', path: '/municipalidad/transparencia' },
]

export const QUICK_ACCESS_ITEMS = [
  {
    title: 'Consultas y Pagos',
    description: 'Tributos, arbitrios y estado de cuenta.',
    path: '/servicios/consultas-pagos',
  },
  {
    title: 'Mesa de Partes',
    description: 'Trámites documentarios y seguimiento.',
    path: '/servicios/mesa-de-partes',
  },
  {
    title: 'Otros Trámites',
    description: 'Accesos directos a RENIEC, SUNARP, SUNAT y más entidades.',
    path: '/servicios/otros-tramites',
  },
  {
    title: 'Reporta Incidencias',
    description: 'Alumbrado, limpieza o seguridad local.',
    path: '/atencion-vecinal/reporta',
  },
  {
    title: 'Libro de Reclamaciones',
    description: 'Registra tu reclamo o queja oficial.',
    path: '/atencion-vecinal/reclamaciones',
  },
  {
    title: 'Transparencia',
    description: 'Normas, funcionarios y gestión pública.',
    path: '/municipalidad/transparencia',
  },
]

export const EXTERNAL_PROCEDURES = [
  {
    id: 'reniec',
    entity: 'RENIEC',
    title: 'Trámites de DNI y Actas',
    description: 'Renovación de DNI, duplicado, cambio de domicilio y copias certificadas de actas.',
    url: 'https://www.gob.pe/reniec',
    tag: 'Identidad',
  },
  {
    id: 'sunarp',
    entity: 'SUNARP',
    title: 'Consultas y Publicidad Registral',
    description: 'Consulta vehicular, búsqueda de partidas registrales y estado de títulos.',
    url: 'https://www.gob.pe/sunarp',
    tag: 'Registros Públicos',
  },
  {
    id: 'sunat',
    entity: 'SUNAT',
    title: 'Clave SOL, RUC y Comprobantes',
    description: 'Inscripción o reactivación de RUC, emisión de recibos por honorarios y consultas.',
    url: 'https://www.gob.pe/sunat',
    tag: 'Tributario',
  },
  {
    id: 'pnp-antecedentes',
    entity: 'Policía Nacional (PNP)',
    title: 'Certificado de Antecedentes Policiales',
    description: 'Emisión digital de antecedentes policiales y denuncias policiales virtuales.',
    url: 'https://www.gob.pe/pnp',
    tag: 'Seguridad',
  },
  {
    id: 'mtc',
    entity: 'MTC',
    title: 'Licencias de Conducir y Récord',
    description: 'Revalidación, duplicado de brevete, consulta de puntos y papeletas.',
    url: 'https://www.gob.pe/mtc',
    tag: 'Transporte',
  },
  {
    id: 'essalud-sis',
    entity: 'SIS / EsSalud',
    title: 'Consulta de Afiliación y Acreditación',
    description: 'Verifica tu seguro de salud activo y el centro de atención asignado.',
    url: 'https://www.gob.pe/sis',
    tag: 'Salud',
  },
]