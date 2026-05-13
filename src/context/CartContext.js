import { createContext, useEffect, useState } from "react";

import { useToast } from "./ToastProvider";
import { useAuth } from "./AuthContext";
import { db } from "../config/firebase";
import { doc, setDoc, serverTimestamp } from "firebase/firestore";

import jsPDFInvoiceTemplate from "jspdf-invoice-template";

import userLogo from '../img/partners/user.png';


export const CartContext = createContext();

export const CartProvider = ({ children }) => {

  const [bitcoinPrice, setBitcoinPrice] = useState(75000);
  const [solanaPrice, setSolanaPrice] = useState(82);
  const [ethereumPrice, setEthereumPrice] = useState(2300);
  const [usdtPrice, setUsdtPrice] = useState(1);

  const [coin, setCoin] = useState("bitcoin");

  const coins = ["bitcoin", "ethereum", "solana", "usdt"];

  const { user } = useAuth();
  const { showToast } = useToast();

  // 🔥 CART
  const [cart, setCart] = useState(() => {
    const saved = localStorage.getItem("cart-items");
    return saved ? JSON.parse(saved) : [];
  });
  
  useEffect(() => {
    localStorage.setItem("cart-items", JSON.stringify(cart));
  }, [cart]);


  // Update firestore data..
  useEffect(() => {
    if(!user) return;

    const saveToFirestore = async () => {
      try {
        const ref = doc(db, "users", user.email || user.phoneNumber || "user:" + user.uid);

        await setDoc(ref, {
          wishList: cart, 
          time: serverTimestamp(),
        });
      } catch (err) {
        console.error(err);
      }
    };

    saveToFirestore();
  }, [cart, user]);



  // Add To cart
  const addToCart = (item) => {
    const exists = cart.find((i) => i.id === item.id);

    if (exists) {
      showToast(<>Item is in cart...<br /> </>, "info");
      return;
    }

    if(cart.length == 2) {
      showToast(<>Your cart is full ...<br /> </>, "warning");
      return;
    }

    setCart([...cart, item]);
  };

  // REMOVE
  const removeFromCart = (id) => {
    setCart(cart.filter((item) => item.id !== id));
    viewTop(2000);
  };

  // Clear Cart
  const clearCart = async () => {
    try {
      await new Promise((resolve) => setTimeout(resolve, 1000));

      await setCart([]);
    } catch (err) {
      console.error(err);
    } 
  };

  
  // Check if Item in Cart
  const isInCart = (id) => {
    return cart.some((item) => item.id === id);
  };

  // Calculate TOTAL
  const total = cart.reduce((sum, item) => sum + item.price, 0);

  // Switch to different coin
  const handleNextCoin = () => {
    setCoin(prev => {
        const currentIndex = coins.indexOf(prev);
        const nextIndex = (currentIndex + 1) % coins.length;
        return coins[nextIndex];
    });
  };


  // Scroll To Top
  const viewTop = (duration = 6000) => {
    const start = window.scrollY;
    const startTime = performance.now();
    const animateScroll = (currentTime) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const ease = 1 - Math.pow(1 - progress, 3);
      window.scrollTo(0, start * (1 - ease));
      if (progress < 1) { 
        requestAnimationFrame(animateScroll); 
      }
    };
    requestAnimationFrame(animateScroll);
  };

  const paymentAddresses = {
    bitcoin: "Bitcoin Address - 1AosbEBNvfSWJEANwiD3gyJz7N9as4S1KE",
    ethereum: "Ethereum - 0x34172e1e9e0c9925b5b886b4d9a5650024a9df87",
    solana: "Solana - HoB2Xgu6wBdiAXgPYoFeu1fuQ5giUTAxCMLz6hy1UdTQ",
    usdt: "USDT Address - TTbXFDcJ9PBFDcT64X6TJhJtMtvVSDYwY7"
  };


  const generatePDF = () => {
    if (!cart.length) return;

    // 🔥 TABLE DATA
    const tableDatas = cart.map(item => [
      item.account,
      '$' + item.balance,
      item.info1,
      item.info2,
      item.info3,
      item.info4,
      '$' +item.price
    ]);

    // 🔥 USER INFO
    const userName = user?.displayName || user?.email?.split("@")[0] || user?.phoneNumber || "Dark Nets";

    const userEmail = user?.email || "No Email Provided";

    // 🔥 FILE NAME
    const fileName = `${userName}.pdf`;

    // 🔥 DATE
    const today = new Date().toLocaleDateString();

    // 🔥 PROPS
    const props = {
      outputType: "save",
      fileName,
      logo: {
        src: cart[0].img,
        type: "PNG",
        width: 30,
        height: 30
      },
      business: {
        name: "Dark Nets",
        email: "email@dark-nets.com",
        website: "www.dark-nets.com"
      },
      contact: {
        label: "User: ",
        name: userName,
        address: userEmail
      },
      invoice: {
        label: "Items: ",
        num: cart.length,
        invDate: `Date: ${today}`,
        styles: {
          rowHeight: 14,
          fontSize: 10
        },
        header: [
          { title: "Account" },
          { title: "Balance" },
          { title: "Info1" },
          { title: "Info2" },
          { title: "Info3" },
          { title: "Info4" },
          { title: "Price" }
        ],
        table: tableDatas,
        invTotalLabel: "Total:",
        invTotal: total,
        invDescLabel: "Payment Status: Pending",
        invDesc: `
          ${paymentAddresses[coin]}
        `,
      },
      footer: {
        text: "Copyright © My Checkout 2026",
        pageLabel: "Page ", 
        pageNumber: true
      },
    };


    setTimeout(() => {
      showToast(<>Generating .PDF file ✅ ... <br /> </>, "success");
    }, 300);

    setTimeout(() => jsPDFInvoiceTemplate(props), 5000);
    // 🔥 GENERATE PDF
  };



  useEffect(() => {
    const fetchPrice = async () => {
      try {
        const res = await fetch(
          "https://api.coingecko.com/api/v3/simple/price?ids=bitcoin,solana,tether,ethereum&vs_currencies=usd"
        );
        const data = await res.json();

        setBitcoinPrice(data.bitcoin.usd);
        setSolanaPrice(data.solana.usd);
        setUsdtPrice(data.tether.usd);
        setEthereumPrice(data.ethereum.usd);

      } catch (err) {
        console.error(err);
      }
    };

    fetchPrice();

    const interval = setInterval(fetchPrice, 30000);
    return () => clearInterval(interval);
  }, []);


  return (
    <CartContext.Provider
      value={{ 
        cart, 
        addToCart, 
        removeFromCart, 
        clearCart, 
        
        generatePDF, 

        bitcoinPrice, 
        usdtPrice,
        solanaPrice,
        ethereumPrice,
        
        total, 
        isInCart, 
        viewTop, 
        coin, 
        setCoin, 
        coins, 
        handleNextCoin 
      }}
    >
      {children}
    </CartContext.Provider>
  );
};
