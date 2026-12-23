import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import Home from './pages/Home.jsx';
import Histoire from './pages/Histoire.jsx';
import Carte from './pages/Carte.jsx';
import Voir from './pages/Voir.jsx';
import Commande from './pages/Commande.jsx';
import { CartProvider } from './components/CartContext.jsx';
import './styles/site.css';

const routes = {
  '/': Home,
  '/index.html': Home,
  '/histoire.html': Histoire,
  '/carte.html': Carte,
  '/voir.html': Voir,
  '/commande.html': Commande,
};
const Page = routes[window.location.pathname] ?? Home;

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <CartProvider><Page /></CartProvider>
  </StrictMode>,
);
