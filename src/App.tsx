import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { GalleryPage } from './pages/GalleryPage';

function PreviewPage() {
  return (
    <div className="min-h-screen bg-white">
      <p className="p-8">Preview page placeholder</p>
    </div>
  );
}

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
