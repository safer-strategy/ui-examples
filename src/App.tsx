import { BrowserRouter, Routes, Route } from 'react-router-dom'

function GalleryPage() {
  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <h1 className="text-3xl font-bold text-gray-900">UI Examples Gallery</h1>
      <p className="mt-2 text-gray-600">Browse landing page examples with educational terminology labels.</p>
    </div>
  )
}

function PreviewPage() {
  return (
    <div className="min-h-screen bg-white">
      <p className="p-8">Preview page placeholder</p>
    </div>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<GalleryPage />} />
        <Route path="/preview/:exampleId" element={<PreviewPage />} />
      </Routes>
    </BrowserRouter>
  )
}
