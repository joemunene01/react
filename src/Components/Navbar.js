import React, { useEffect, useState, useContext } from "react";
import { useToast } from "../context/ToastProvider";
import { CartContext } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";
import { useLocation, useNavigate, href } from "react-router-dom";

import '../Styles/nav-menu.css';

import logo7Img from '../img/logos/logo7.png';
import logoImg from '../img/partners/user.png';
import bankImg from '../img/partners/banklogo.png'
import logoutImg from '../img/partners/globe.png';

import homeImg from "../img/partners/house.png";
import checkiImg from '../img/partners/check.png';

import tableImg from "../img/partners/table.png";
import woodForestImg from "../img/partners/woodforest.png";
import wellsImg from "../img/partners/wells.png";
import huntingtonImg from "../img/carousel/huntington.jpg";
import tdImg from "../img/partners/td.png";
import scotiaImg from "../img/partners/scotia.png";
import rbcImg from "../img/partners/rbc.png";
import canadaImg from "../img/partners/canada.png";
import pncImg from "../img/partners/pnclogo.png";
import nfcuImg from "../img/carousel/nfcu.png";
import citiJpg from "../img/partners/citi.jpg";
import citiImg from "../img/partners/citilogo.png";
import bankLogo from "../img/partners/bank.png";
import barclaysImg from "../img/partners/barclays.png";
import mtImg from "../img/partners/mt.png";
import bbvaImg from "../img/partners/bbva.png";
import truistImg from "../img/carousel/truist.jpg";
import chimeImg from "../img/partners/chime.jpg";
import chaseImg from "../img/partners/chase.png"
import Clock from "./Clock";

const Navbar = () => {
  const { cart, clearCart, total, viewTop } = useContext(CartContext);

  const { showToast } = useToast();
  const { user, logout, sendVerification } = useAuth();
  const { pathname } = useLocation();
  const navigate = useNavigate();

  const [showNav, setShowNav] = useState(false);
  const [open, setOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const getLogo = () => {
    if (pathname === "/") return logoImg;

    if (pathname.startsWith("/bankofamerica")) return bankImg;
    if (pathname.startsWith("/barclays")) return barclaysImg;
    if (pathname.startsWith("/bbva")) return bbvaImg;
    if (pathname.startsWith("/chase")) return chaseImg;
    if (pathname.startsWith("/chime")) return chimeImg;
    if (pathname.startsWith("/citi")) return citiImg;
    if (pathname.startsWith("/huntington")) return huntingtonImg;
    if (pathname.startsWith("/m&t")) return mtImg;
    if (pathname.startsWith("/navyfederal")) return nfcuImg;
    if (pathname.startsWith("/pnc")) return pncImg;
    if (pathname.startsWith("/rbc")) return rbcImg;
    if (pathname.startsWith("/scotia")) return scotiaImg;
    if (pathname.startsWith("/td")) return tdImg;
    if (pathname.startsWith("/truist")) return truistImg;
    if (pathname.startsWith("/wellsfargo")) return wellsImg;
    if (pathname.startsWith("/woodforest")) return woodForestImg;

    return logoImg;
  };

  const getClassName = () => {
    if(pathname.startsWith("/bbva")) return "logo-50";
    if(pathname.startsWith("/chime")) return "logo-50";
    if(pathname.startsWith("/huntington")) return "logo-50";
    if(pathname.startsWith("/m&t")) return "logo-50";
    if(pathname.startsWith("/pnc")) return "logo-50";
    if(pathname.startsWith("/td")) return "logo-50";
    if(pathname.startsWith("/truist")) return "logo-50";
    if(pathname.startsWith("/navyfederal")) return "logo-50";
    if(pathname.startsWith("/wellsfargo")) return "logo-50";
    if(pathname.startsWith("/woodforest")) return "logo-50";

    return "";
  }


  // Handle resize (like resizeFix)
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth > 1091) {
        setMenuOpen(true); setShowNav(true);
      }
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Toggle scroll Header and Fixed Header
  useEffect(() => {
    const handleScroll = () => { setScrolled(window.scrollY > 150); };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);


  const imgName = cart[0]?.bank?.toLowerCase() || "";


  return (
    <header className={scrolled ? "scrollHeader" : "fixedHeader"}>
      <div className="navbar-default">
        <nav className="navbar">
          <a className="navbar-header" id="navs" href="home">
            <img id="logo" alt="Profile" src={getLogo()} className={getClassName()}/>
            <div>
              <input readOnly id="jinaHolder" value={user?.displayName || user?.email?.split("@")[0] || user?.phoneNumber || 'Dark Nets'} />
              <span id="jinaHolder2">
                Bank Logs Available For Sale ...
              </span>
            </div>
          </a>

          <div className={`navbar-toggler ${menuOpen ? "menu-opened" : ""}`} id="nav-toggle" onClick={() => { setMenuOpen(!menuOpen); setShowNav(!showNav); }}> </div>

          <ul className={`navbar-nav ${showNav ? "open" : ""}`}>

            {[
              { navs: "bankofamerica", className: "nav-bank" },
              { navs: "chase", className: "nav-chase" },
              { navs: "chime", className: "nav-chime" },
              { navs: "citi", className: "nav-citi" },
              { navs: "huntington", className: "nav-hunt" },
              { navs: "navyfederal", className: "nav-fed" },
              { navs: "rbc", className: "nav-rbc" },
              { navs: "truist", className: "nav-truist" },
              { navs: "wellsfargo", className: "nav-wells" },
              { navs: "woodforest", className: "nav-wood" },
            ].map((item, i) => (
              <li key={i} className="nav-large">
                <a 
                  className={item.className} 
                  onClick={() => { viewTop(1000); navigate(`/${item.navs}`) }}
                ></a>
              </li>
            ))}


            {[
              { navs: "bankofamerica", img: bankImg, name: "Bank America", class: "" },
              { navs: "chase", img: chaseImg, name: "Chase Bank", class: "" },
              { navs: "chime", img: chimeImg, name: "Chime Bank", class: "bord-50" },
              { navs: "citi", img: citiJpg, name: "Citi Group", class: "bord-50" },
              { navs: "huntington", img: huntingtonImg, name: "Huntington", class: "bord-50" },
              { navs: "navyfederal", img: nfcuImg, name: "Navy Federal", class: "bord-50" },
              { navs: "wellsfargo", img: wellsImg, name: "Wells Fargo", class: "bord-50" },
              { navs: "woodforest", img: woodForestImg, name: "Woodforest", class: "bord-50" },
            ].map((item, i) => (
              <li key={i} className="nav-small">
                <img alt="" src={item.img} className={item.class} />
                <a className="butn" 
                  onClick={() => { 
                    viewTop(1000); 
                    setMenuOpen(!menuOpen); 
                    setShowNav(!showNav);
                    navigate(`/${item.navs}`) 
                  }}
                > 
                  {item.name}  
                </a>
              </li>
            ))}

          </ul>

          <div className="attr-nav">
            <ul>
              <li className="dropdown">
                <div className="dropdown-toggle" onMouseEnter={() => setOpen(!open)} onClick={() => setOpen(!open)}>
                  <Clock />
                  <p id="cart" className={cart.length > 0 ? "" : "display-none"}> 
                    {cart.length}
                  </p>
                </div>
                <ul className={`dropdown-menu ${open ? "show" : ""}`}>
                  
                  <li className="thegold">
                    <img id="cart-logo" src={tableImg} alt="" />  
                      <a className="butn" id="totals" onClick={cart?.length > 0 ?
                        () => { window.location.assign('checkout'); }
                      : 
                        () => { setOpen(!open); setTimeout(() => showToast(<>Your cart is empty ...<br /> </>, "warning"), 600); }
                      }> 
                        <> Cart: ${total.toLocaleString()}</>
                      </a>
                  </li>

                  <li className="thegold">
                    <img alt="" src={logoutImg} /> 
                    <a className="butn" id="logout" onClick={() => { clearCart(); logout(); }}>
                      Sign - Out
                    </a>
                  </li>

                  <li className="thegold">
                    <img alt="" src={homeImg} /> 
                    <a className="butn" id="home" href="home"> 
                      Home Page
                    </a>
                  </li>

                </ul>
              </li>
            </ul>
          </div>
        </nav>
      </div>    
    </header>
  );
};

export default Navbar;