import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar/Navbar";
import Footer from "./components/Footer/Footer";
import Home from "./pages/Home";
import Providers from "./pages/Providers";
import ProviderDetail from "./pages/ProviderDetail";
import ContactForm from "./pages/ContactForm"; 
import BookingWithProvider from "./pages/BookingWithProvider";
import CategoriesWithProviders from "./pages/CategoriesWithProviders";
import Login from "./pages/Login";
import Register from "./pages/Register";

function App() {
  return (
    <Router>
      <Navbar />
      <main className="container my-4">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/providers" element={<Providers />} />
          <Route path="/providers/:id" element={<ProviderDetail />} />
          <Route path="/contact" element={<ContactForm />} />
          <Route path="/book" element={<BookingWithProvider />} />
          <Route path="/categories" element={<CategoriesWithProviders />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
        </Routes>
      </main>
      <Footer />
    </Router>
  );
}

export default App;
