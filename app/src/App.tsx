import { HashRouter, Routes, Route } from 'react-router-dom';
import Layout from '@/components/Layout';
import DashboardPage from '@/pages/DashboardPage';
import KPIFormPage from '@/pages/KPIFormPage';
import AreaFormPage from '@/pages/AreaFormPage';
import HeaderFormPage from '@/pages/HeaderFormPage';
import SetupPage from '@/pages/SetupPage';

function App() {
  return (
    <HashRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<DashboardPage />} />
          <Route path="/form-kpi" element={<KPIFormPage />} />
          <Route path="/form-area" element={<AreaFormPage />} />
          <Route path="/form-header" element={<HeaderFormPage />} />
          <Route path="/setup" element={<SetupPage />} />
        </Route>
      </Routes>
    </HashRouter>
  );
}

export default App;
