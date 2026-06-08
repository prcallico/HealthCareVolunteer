import { HashRouter, Routes, Route } from 'react-router-dom';
import { LangProvider }               from './context/LangContext';
import Layout                         from './components/layout/Layout';

import HomePage          from './pages/HomePage';
import VolunteerPage     from './pages/VolunteerPage';
import OpportunitiesPage from './pages/OpportunitiesPage';
import DonatePage        from './pages/DonatePage';
import OrganizationsPage from './pages/OrganizationsPage';
import GuatemalaPage     from './pages/GuatemalaPage';
import ImpactPage        from './pages/ImpactPage';
import AboutPage         from './pages/AboutPage';
import ContactPage       from './pages/ContactPage';
import LoginPage         from './pages/LoginPage';
import DashboardPage     from './pages/DashboardPage';

export default function App() {
  return (
    <HashRouter>
      <LangProvider>
        <div className="min-h-screen flex flex-col">
          <Layout>
            <Routes>
              <Route path="/"              element={<HomePage          />} />
              <Route path="/volunteer"     element={<VolunteerPage     />} />
              <Route path="/opportunities" element={<OpportunitiesPage />} />
              <Route path="/donate"        element={<DonatePage        />} />
              <Route path="/organizations" element={<OrganizationsPage />} />
              <Route path="/guatemala"     element={<GuatemalaPage     />} />
              <Route path="/impact"        element={<ImpactPage        />} />
              <Route path="/about"         element={<AboutPage         />} />
              <Route path="/contact"       element={<ContactPage       />} />
              <Route path="/login"         element={<LoginPage         />} />
              <Route path="/dashboard"     element={<DashboardPage     />} />
              <Route path="*"              element={<NotFound          />} />
            </Routes>
          </Layout>
        </div>
      </LangProvider>
    </HashRouter>
  );
}

function NotFound() {
  return (
    <main className="min-h-[60vh] flex flex-col items-center justify-center text-center px-4">
      <h1 className="font-display text-6xl font-normal text-navy mb-4" aria-label="Page not found — error 404">404</h1>
      <p className="text-xl text-brand-muted mb-8">Page not found.</p>
      <a href="/" className="btn-primary">Return Home</a>
    </main>
  );
}
