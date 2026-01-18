import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { GalleryPage } from './pages/GalleryPage';
import { PreviewPage } from './pages/PreviewPage';
import { useThemeApplication } from './hooks/useThemeApplication';

export default function App() {
  useThemeApplication();

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<GalleryPage />} />
        <Route path="/preview/:exampleId" element={<PreviewPage />} />
      </Routes>
    </BrowserRouter>
  );
}
