import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import MapPage from './pages/MapPage';
import SearchPage from './pages/SearchPage';
import DashboardPage from './pages/DashboardPage';
import IndustryDetail from './pages/IndustryDetail';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<MapPage />} />
          <Route path="/search" element={<SearchPage />} />
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/industry/:id" element={<IndustryDetail />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
