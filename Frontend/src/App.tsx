
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Index from './pages/Index'
import ProductsPage from './pages/ProductsPage'
import ProductPage from './pages/ProductPage'

function App() {

  return (
    <>
      <BrowserRouter >
        <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/products" element={<ProductsPage />} />
            <Route path="/product" element={<ProductPage />} />
            
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
