import { BrowserRouter, Routes, Route } from 'react-router-dom'
import './css/App.css'
import Home from './pages/home'
import Product from './pages/product'
import CartPage from './pages/cart'
import Contact from './pages/contact'
import { ShopProvider, useShop } from './context/ShopContext'
import ToastContainer from './components/ToastContainer'

// Wrapper component to access context for ToastContainer
const AppContent = () => {
  const { notifications, removeNotification } = useShop();
  
  return (
    <>
      <ToastContainer notifications={notifications} removeNotification={removeNotification} />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/home" element={<Home />} />
          <Route path="/product" element={<Product />} />
          <Route path="/cart" element={<CartPage />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </BrowserRouter>
    </>
  );
};

function App() {
  return (
    <ShopProvider>
      <AppContent />
    </ShopProvider>
  )
}

export default App



