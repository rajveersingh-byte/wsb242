import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'

import Header from './Comman/Header.jsx'
import Footer from './Comman/Footer.jsx'
import Nav from './Nav.jsx'
import { BrowserRouter } from 'react-router-dom'
import 'react-responsive-pagination/themes/classic-light-dark.css';
import CommanContext from './Context/CommanContext.jsx'



createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <CommanContext>
        <Header />
        <Nav />
        <Footer />
      </CommanContext>
    </BrowserRouter>
  </StrictMode>,
)
