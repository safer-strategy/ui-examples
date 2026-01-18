import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { GalleryPage } from './pages/GalleryPage';
import { PreviewPage } from './pages/PreviewPage';
import { ComposedPreviewPage } from './pages/ComposedPreviewPage';
import { useThemeApplication } from './hooks/useThemeApplication';

export default function App() {
  useThemeApplication();

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<GalleryPage />} />
        <Route path="/preview/:exampleId" element={<PreviewPage />} />
        <Route path="/preview/composed" element={<ComposedPreviewPage />} />
      </Routes>
    </BrowserRouter>
  );
}
