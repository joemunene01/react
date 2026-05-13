import React, { useContext, useMemo } from "react";
import { useToast } from "../context/ToastProvider";
import { CartContext } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";
import { useLocation, useNavigate } from "react-router-dom";

export default function Footer() {
  const {
    cart,
    viewTop,
    bitcoinPrice,
    usdtPrice,
    solanaPrice,
    ethereumPrice,
    coin,
    total
  } = useContext(CartContext);

  const { showToast } = useToast();
  const location = useLocation();
  const navigate = useNavigate();

  const { user, sendVerification, linkWithGoogle } = useAuth();

  const isHomePage = ["/", "/home"].includes(location.pathname);
  const isCheckout = location.pathname === "/checkout";
  const hasItems = cart.length > 0;
  const deviceWidth = window.innerWidth > 700;

  const messages = useMemo(() => ({
    bitcoin: `${(total / bitcoinPrice).toFixed(5)} BITCOIN`,
    ethereum: `${(total / ethereumPrice).toFixed(5)} ETHEREUM`,
    solana: `${(total / solanaPrice).toFixed(5)} SOLANA`,
    usdt: `$${(total / usdtPrice).toFixed(0)} USDT`
  }), [total, bitcoinPrice, ethereumPrice, solanaPrice, usdtPrice]);

  const handleCheckoutToast = () => {
    showToast(<> {messages[coin]} <br /> Payment Not Detected... </>, "warning");
  };

  const goTo = (path) => {
    viewTop();
    setTimeout(() => navigate(path), 2000); 
  };

  const handleClick = () => {
    if (isCheckout) {
      return handleCheckoutToast();
    } 
    if (isHomePage) {
      return hasItems ? goTo("/checkout") : viewTop();
    }
    return hasItems ? goTo("/checkout") : goTo("/home");
  };

  const getLabel = () => {
    if (isCheckout) {
      return <> Checkout <i className="fas fa-toggle-on" /> </>
    } 

    if (isHomePage) {
      return hasItems
        ? <> Checkout <i className="fas fa-toggle-on" /> </>
        : <> Scroll Up <i className="fas fa-angle-up" /> </>
    }
  };

  const emailFunction = () => {
    if (user?.email) {
      return sendVerification(user);
    } else {
      linkWithGoogle();
    }

  }

  const checkIfCart = () => {
    if(window.innerWidth < 700) {
      goTo('/home');
    } else {
      if(hasItems) {
        return goTo('/checkout')
      } else {
        return showToast(<>Your cart is empty ...<br /> </>, "warning");
      }
    }
  }

  return (
    <>
      <div className={`${isHomePage ? "home-section" : "footer-section"}`}>
        {isCheckout ? 
          <>
            <button className="butn shop" id="footer" onClick={handleClick}>
              Checkout <i className="fas fa-toggle-on" /> 
            </button>
            {deviceWidth && 
              <button className="butn" id="footer" onClick={() =>emailFunction()}>
                Email CC <i className="fas fa-comment" />
              </button> 
            }
          </>
        : (isHomePage && deviceWidth) || (isHomePage && cart?.length > 0) ? 
          <>
            <button className="butn shop" id="footer" onClick={handleClick}>
              {getLabel()}
            </button>
          </>
        : 
          <>
            <button className="butn" id="vpn-icon" onClick={() => checkIfCart() }>
              <i className="fas fa-home" />
            </button>

            <button className="butn" id="vpn-icon" onClick={() =>emailFunction()}>
              <i className="fas fa-user-check" />
            </button>

            <button className="butn" id="vpn-icon" onClick={() => viewTop(3000) }>
              <i className="fas fa-angle-up" />
            </button>
          </> 
        }
      </div>

      <div className="section-heading"><h4 /></div>
    </>
  );
}