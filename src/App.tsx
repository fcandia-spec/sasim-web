import { lazy, Suspense } from 'react';
import { Routes, Route, useNavigate, useParams } from 'react-router-dom';
import Nav from '@/components/Nav';
import Footer from '@/components/Footer';
import Inicio from '@/pages/Inicio';
import Cursos from '@/pages/Cursos';
import CursoDetalle from '@/pages/CursoDetalle';
import Juegos from '@/pages/Juegos';
import Nosotros from '@/pages/Nosotros';
import Suscribirse from '@/pages/Suscribirse';
import ConoceMas from '@/pages/ConoceMas';
import Perfil from '@/pages/Perfil';

const Blog = lazy(() => import('@/pages/Blog'));

function CursoDetalleRoute() {
  const navigate = useNavigate();
  const { id } = useParams();
  const onNavigate = (page: string, courseId?: string) => {
    navigate(page === 'curso' && courseId ? `/cursos/${courseId}` : `/${page}`);
  };

  return <CursoDetalle cursoId={id ?? null} onNavigate={onNavigate} />;
}

export default function App() {
  const navigate = useNavigate();
  const onNavigate = (page: string, id?: string) => {
    navigate(page === 'curso' && id ? `/cursos/${id}` : `/${page}`);
  };

  return (
    <>
      <Nav />
      <main style={{ paddingTop: 'var(--nav-h)', minHeight: '100vh' }}>
        <Routes>
          <Route path="/"            element={<Inicio onNavigate={onNavigate} />} />
          <Route path="/cursos"      element={<Cursos onNavigate={onNavigate} />} />
          <Route path="/cursos/:id"  element={<CursoDetalleRoute />} />
          <Route path="/blog"        element={
            <Suspense fallback={<div style={{ padding: '2rem', textAlign: 'center' }}>Cargando…</div>}>
              <Blog />
            </Suspense>
          } />
          <Route path="/juegos"      element={<Juegos />} />
          <Route path="/nosotros"    element={<Nosotros />} />
          <Route path="/suscribirse" element={<Suscribirse />} />
          <Route path="/conocemas"   element={<ConoceMas />} />
          <Route path="/perfil"      element={<Perfil onNavigate={onNavigate} />} />
          <Route path="*"            element={<Inicio onNavigate={onNavigate} />} />
        </Routes>
      </main>
      <Footer />
    </>
  );
}