import React from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';

import Contact from './pages/Contact';
import NotFound from './pages/NotFound';

import NavbarUp from './components/NavbarUp';
import Headerr from './components/Headerr';
import Main from './components/Main';
import ContactNavbar from './components/ContactNavbar';
import ContactFooter from './components/ContactFooter';
import Price from './pages/Price';
import PriceNavbar from './components/PriceNavbar';

const App = () => {
  return (
    <>
      

      <Routes>
        <Route
          path="/"
          element={
            <>
            <NavbarUp />
              <Headerr />
              <Main />
            </>
          }
        />

        <Route path="/sp-contact" element={
          <> 
          <ContactNavbar/>
          <Contact />
          <ContactFooter />
          </>
          } />

        <Route path="/pricing" element={
          <>
            <PriceNavbar />
            <Price />
          </>
        } />  

        <Route
          path="/contact"
          element={<Navigate to="/sp-contact" replace />}
        />

        <Route path="*" element={<NotFound />} />
      </Routes>
    </>
  );
};

export default App;