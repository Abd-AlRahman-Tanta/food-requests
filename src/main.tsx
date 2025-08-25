import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import App from './App.tsx'
import './index.css'
import Cart from './pages/Cart.tsx'
import Home from './pages/Home.tsx'
import ProductInfo from './pages/ProductInfo.tsx'



const roots = createBrowserRouter([{
  path: "/",
  element: <App />,
  children: [
    {
      path: "",
      element: <Home />
    },
    {
      path: "/product/:id",
      element: <ProductInfo />
    },
    {
      path: "/cart",
      element: <Cart />
    }
  ]
}])
createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <RouterProvider router={roots} />
  </StrictMode>,
)
