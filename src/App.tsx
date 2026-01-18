import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { GalleryPage } from './pages/GalleryPage';
import { PreviewPage } from './pages/PreviewPage';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<GalleryPage />} />
        <Route path="/preview/:exampleId" element={<PreviewPage />} />
      </Routes>
    </BrowserRouter>
  );
}
