import React, { useEffect, useState } from "react";
import { Routes, Route, useNavigate } from "react-router-dom";

import { CartProvider } from "./context/CartContext";
import { AuthProvider, useAuth } from "./context/AuthContext";

import './Styles/app.min.css';
import './Styles/main.css';

import BankofAmerica from './Banks/BankofAmerica';
import Barclays from './Banks/Barclays';
import Bbva from './Banks/Bbva';
import Chase from './Banks/Chase';
import Chime from './Banks/Chime';
import Citi from './Banks/Citi';
import Huntington from './Banks/Huntington';
import NavyFederal from './Banks/NavyFederal';
import Mt from './Banks/M&t';
import Pnc from './Banks/Pnc';
import Rbc from './Banks/Rbc';
import Scotia from './Banks/Scotia';
import Truist from './Banks/Truist';
import Td from './Banks/Td';
import WellsFargo from './Banks/WellsFargo';
import Woodforest from './Banks/Woodforest';

import Navbar from './Components/Navbar';
import ScrollToTop from "./Components/ScrollTop";
import StyleSwitcher from "./Components/StyleSwitch";

import Home from './Pages/Home';
import Login from "./Pages/Login";
import GoogleOneTap from "./GoogleOneTap";
import Checkout from './Pages/Checkout';


export default function App() {
  const { isAuthenticated, loading } = useAuth();

  if (loading) {
    return (
      <div id="preloader">
        <div className="row loader">
          <div className="loader-icon"></div>
        </div>
      </div>
    );
  }  

  return (
    <>
      <CartProvider>
        {isAuthenticated ? (
          <>
            
            <Navbar />

            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/home" element={<Home />} />
              <Route path="/checkout" element={<Checkout />} />
              <Route path="/chime" element={<Chime />} />
              <Route path="/bankofamerica" element={<BankofAmerica />} />
              <Route path="/barclays" element={<Barclays />} />
              <Route path="/bbva" element={<Bbva />} />
              <Route path="/chase" element={<Chase />} />
              <Route path="/citi" element={<Citi />} />
              <Route path="/huntington" element={<Huntington />} />
              <Route path="/navyfederal" element={<NavyFederal />} />
              <Route path="/m&t" element={<Mt />} />
              <Route path="/pnc" element={<Pnc />} />
              <Route path="/rbc" element={<Rbc />} />
              <Route path="/scotia" element={<Scotia />} />
              <Route path="/truist" element={<Truist />} />
              <Route path="/td" element={<Td />} />
              <Route path="/woodforest" element={<Woodforest />} />
              <Route path="/wellsfargo" element={<WellsFargo />} />
              <Route path="*" element={<Home />} />
            </Routes>

            <ScrollToTop />

            <StyleSwitcher />

          </>
        ) : (
          <>
            <Login />
            <GoogleOneTap />
          </>
        )}
      </CartProvider>
    </>
  );
}