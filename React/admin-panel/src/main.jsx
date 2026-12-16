import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { createBrowserRouter, createRoutesFromElements, Route, RouterProvider, Routes } from 'react-router-dom'
import Rootlayout from './Comments/Rootlayout'
import Dashboard from './comman/Dashboard'
import AddSize from './pages/Size/AddSize'
import ViewSize from './pages/Size/ViewSize'

let GroupRoutes = createBrowserRouter(
  createRoutesFromElements(
        <Route element={<Rootlayout/>}>
          <Route path='/' element={<Dashboard/>} />

          <Route path='/add-size' element={<AddSize/>} />
          <Route path='/view-size' element={<ViewSize/>} />
        </Route>
  )
)

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={GroupRoutes} />
  </StrictMode>,
)
