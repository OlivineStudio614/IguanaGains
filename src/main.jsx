import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { PostsProvider } from './context/PostsContext'
import { CartProvider } from './context/CartContext'
import App from './App'
import './styles/tokens.css'
import './styles/global.css'
import './styles/shell.css'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <PostsProvider>
        <CartProvider>
          <App />
        </CartProvider>
      </PostsProvider>
    </BrowserRouter>
  </StrictMode>,
)
