import { BrowserRouter, Route, Routes, Navigate } from 'react-router-dom'
import MainLayout from '../layouts/MainLayout'
import ProtectedRoute from './ProtectedRoute'
import HomePage from '../features/home/HomePage'
import EmergenciesPage from '../features/emergencies/EmergenciesPage'
import ServicesPage from '../features/services/ServicesPage'
import NewsListPage from '../features/news/NewsListPage'
import NewsDetailPage from '../features/news/NewsDetailPage'
import CitizenSupportPage from '../features/support/CitizenSupportPage'
import InstitutionPage from '../features/institution/InstitutionPage'
import LoginPage from '../features/auth/LoginPage'
import RegisterPage from '../features/auth/RegisterPage'
import OtherProceduresPage from '../features/services/OtherProceduresPage'
import LocationPage from '../features/location/LocationPage'
import ConsultaDocumentoPage from '../features/consultas/ConsultaDocumentoPage'
import ScrollToTop from '../components/ScrollToTop'
import MapaTerritorialPage from '../pages/MapaTerritorialPage'

export default function AppRouter() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<MainLayout />}>
          <Route index element={<HomePage />} />
          <Route path="emergencias" element={<EmergenciesPage />} />
          {/* Autenticación */}
          <Route path="iniciar-sesion" element={<LoginPage />} />
          <Route path="registro" element={<RegisterPage />} />
          {/* Servicios públicos */}
          <Route path="servicios" element={<ServicesPage section="general" />} />
          <Route path="servicios/tupa" element={<ServicesPage section="tupa" />} />
          <Route path="servicios/licencias" element={<ServicesPage section="licencias" />} />
          <Route path="servicios/mesa-de-partes" element={<ServicesPage section="mesa-de-partes" />} />
          <Route path="servicios/programas-sociales" element={<ServicesPage section="programas-sociales" />} />
          {/* Única sección que exige iniciar sesión */}
          <Route
            path="servicios/consultas-pagos"
            element={
              <ProtectedRoute>
                <ServicesPage section="consultas-pagos" />
              </ProtectedRoute>
            }
          />
          {/* Noticias */}
          <Route path="noticias" element={<NewsListPage />} />
          <Route path="noticias/:slug" element={<NewsDetailPage />} />
          {/* Atención vecinal */}
          <Route path="atencion-vecinal/reporta" element={<CitizenSupportPage section="reporta" />} />
          <Route path="atencion-vecinal/reclamaciones" element={<CitizenSupportPage section="reclamaciones" />} />
          <Route path="atencion-vecinal/contacto" element={<CitizenSupportPage section="contacto" />} />
          {/* Institucional */}
          <Route path="municipalidad/autoridades" element={<InstitutionPage section="autoridades" />} />
          <Route path="municipalidad/normas" element={<InstitutionPage section="normas" />} />
          <Route path="municipalidad/convocatorias" element={<InstitutionPage section="convocatorias" />} />
          <Route path="municipalidad/transparencia" element={<InstitutionPage section="transparencia" />} />
          <Route path="*" element={<Navigate to="/" replace />} />
          <Route path="servicios/otros-tramites" element={<OtherProceduresPage />} />
          <Route path="atencion-vecinal/reporta" element={<CitizenSupportPage section="reporta" />} />
          <Route path="ubicacion" element={<LocationPage />} />
          <Route path="/servicios/consulta-dni-ruc" element={<ConsultaDocumentoPage />} />
          <Route path="/servicios/mapa-territorial" element={<MapaTerritorialPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}