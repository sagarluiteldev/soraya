import React from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { useLenis } from './hooks/useLenis';
import { HomePage } from './pages/HomePage';
import { PrivacyPolicyPage } from './pages/PrivacyPolicyPage';
import { NotFoundPage } from './pages/NotFoundPage';
import { PasswordPage } from './pages/PasswordPage';
import { StyleGuidePage } from './pages/template-info/StyleGuidePage';
import { InstructionsPage } from './pages/template-info/InstructionsPage';
import { ComponentsPage } from './pages/template-info/ComponentsPage';
import { ChangelogPage } from './pages/template-info/ChangelogPage';
import { LicensesPage } from './pages/template-info/LicensesPage';

const AppRoutes: React.FC = () => {
  const location = useLocation();
  useLenis(location.pathname, location.hash);

  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
      <Route path="/401" element={<PasswordPage />} />
      <Route path="/404" element={<NotFoundPage />} />
      <Route path="/template-info/style-guide" element={<StyleGuidePage />} />
      <Route path="/template-info/instructions" element={<InstructionsPage />} />
      <Route path="/template-info/components" element={<ComponentsPage />} />
      <Route path="/template-info/changelog" element={<ChangelogPage />} />
      <Route path="/template-info/licenses" element={<LicensesPage />} />
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
};

export const App: React.FC = () => (
  <BrowserRouter>
    <AppRoutes />
  </BrowserRouter>
);

export default App;
