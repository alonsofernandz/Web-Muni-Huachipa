import WorkInProgressSection from '../../components/WorkInProgressSection'

const WIP_INSTITUTION = {
  autoridades: {
    title: 'Directorio de autoridades en actualización',
    description:
      'Pronto publicaremos aquí la información institucional y de gestión de la municipalidad.',
  },
  normas: {
    title: 'Normas y ordenanzas en preparación',
    description:
      'Estamos organizando las ordenanzas municipales y documentos normativos para consulta ciudadana.',
  },
  convocatorias: {
    title: 'Convocatorias próximamente',
    description:
      'Próximamente encontrarás aquí los avisos y procesos vigentes de la Municipalidad de Santa María de Huachipa.',
  },
  transparencia: {
    title: 'Portal de transparencia en construcción',
    description:
      'Estamos preparando la información pública institucional para facilitar el acceso a los vecinos.',
  },
}

export default function InstitutionPage({ section = 'transparencia' }) {
  const wip = WIP_INSTITUTION[section] || WIP_INSTITUTION.transparencia

  return (
    <WorkInProgressSection
      title={wip.title}
      description={wip.description}
      showEmergencyButton={false}
    />
  )
}