
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Index from './pages/Index'
import ProductsPage from './pages/ProductsPage'
import ProductPage from './pages/ProductPage'
import CheckoutPage from './pages/CheckoutPage'
import ContactUsPage from './pages/ContactUsPage'
import AdminPage from './pages/AdminPage'
import FQAPage from './pages/FQAPage'

function App() {

  return (
    <>
      <BrowserRouter >
        <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/products" element={<ProductsPage />} />
            <Route path="/product/:productId" element={<ProductPage   />} />
            <Route path="/checkout" element={<CheckoutPage  />}  />
            <Route path="/contact-us" element={<ContactUsPage  />}  />
            <Route path="/admin" element={<AdminPage  />}  />
            <Route path="/FQA" element={<FQAPage  />}  />
            
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
