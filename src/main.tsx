import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { createBrowserRouter, RouterProvider } from 'react-router'
import './index.css'
import App from './App.tsx'
import Home from './home.tsx'
import About from './pages/about.tsx'
import Contact from './pages/contact.tsx'


const Data = async () => {
  const f1 = await fetch('https://dummyjson.com/quotes/1')
  const f2 = await f1.json()

  return f2
}



const router = createBrowserRouter([
  {
    path: "/",
    Component: App,
    children: [
      {
        path: "/home",
        Component: Home
      },
      {
        path: "/about",
        Component: About,
        loader: Data
      },
      {
        path: "/contact",
        Component: Contact
      },

    ]
  },

])











createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)
