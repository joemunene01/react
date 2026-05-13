import React, { useRef, useState, useEffect, useContext } from 'react';
import { CartContext } from '../context/CartContext';
import { useAuth } from "../context/AuthContext";
import { useToast } from "../context/ToastProvider";
import { useNavigate } from "react-router-dom";

import "../Styles/toast.css";
import "../Styles/checkout.css";

import backgroundImg from "../img/wall/home.jpg";

import bitcoinAddress from "../img/bitcoin.jpeg";
import solanaAddress from "../img/solana.jpg";
import usdtAddress from "../img/usdt.jpeg";
import ethereumAddress from "../img/ethereum.jpeg";

import bitImg from "../img/partners/bit.png";

import bitcoinImg from "../img/partners/bitcoin.png";
import solImg from "../img/partners/solana.png";
import usdtImg from "../img/partners/usdt.png";
import ethImg from "../img/partners/ethereum.png";
import theLogoImg from "../img/partners/banklogo.png";

import moneyImg from "../img/partners/money.png"
import coImg from '../img/coin.png';

import Table from '../Components/Table';
import CheckoutTimer from '../Components/Timer';
import ChimeCarousel from '../Cashout/Chime';

import AchCarousel from '../Cashout/Ach';
import BoaCarousel from '../Cashout/America';
import NfcuCarousel from '../Cashout/Nfcu';
import WellsCarousel from '../Cashout/Wells';
import HuntCarousel from '../Cashout/Huntington';
import WoodCarousel from '../Cashout/Wood';
import WireCarousel from '../Cashout/Wire';
import CoinbaseCarousel from '../Cashout/Coinbase';
import ParticlesCanvas from '../Components/Particles';
import Footer from "../Components/Footer";
import CustomModal from '../Components/CustomModal';
import ShopCard from '../Components/ShopCard';


export default function Checkout() {
    const { showToast } = useToast();
    const { cart, bitcoinPrice, total, viewTop, coin, setCoin, coins, generatePDF, handleNextCoin } = useContext(CartContext);

    const navigate = useNavigate();
    const inputRef = useRef(null);

    const { user, sendVerification, linkWithGoogle } = useAuth();

    const [copied, setCopied] = useState(false);


    useEffect(() => {
        const elements = document.querySelectorAll("[data-background]");
        elements.forEach(el => {
            const bg = el.getAttribute("data-background");
            if (bg) {el.style.backgroundImage = `url(${bg})`;}
        });
        document.getElementById("theme").href = "./Styles/style-7.css";
    }, []);

    // Copy Crypto Address
    const handleCopy = async () => {
        const value = inputRef.current.value;
        try {
            await navigator.clipboard.writeText(value);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        } catch (err) {
            console.error("Copy failed", err);
        }
    };
    const handleClickInput = () => {
        inputRef.current.select();
        handleCopy();
    };


    const componentMap = {
        'Chime': <ChimeCarousel />,
        'Chase': <AchCarousel />,
        'BBVA': <AchCarousel />,
        'Scotia': <AchCarousel />,
        'TD': <AchCarousel />,
        'Truist': <AchCarousel />,
        'America': <BoaCarousel />,
        'Navy': <NfcuCarousel />,
        'Wells': <WellsCarousel />,
        'Huntington': <HuntCarousel />,
        'Woodforest': <WoodCarousel />,
        'Citi': <WireCarousel />,
        'Barclays': <CoinbaseCarousel />,
        'PNC': <CoinbaseCarousel />,
        'RBC': <CoinbaseCarousel />,
        'M&T': <WireCarousel />
    };

    const key = Object.keys(componentMap).find(k =>
        cart[0]?.bank.includes(k)
    );

    useEffect(() => {
        if (!cart || cart.length === 0) {
            setTimeout(() => navigate("/home"), 600);
        }
    }, [cart, navigate]);


    const addresses = {
        bitcoin: "1AosbEBNvfSWJEANwiD3gyJz7N9as4S1KE",
        ethereum: "0x34172e1e9e0c9925b5b886b4d9a5650024a9df87",
        solana: "HoB2Xgu6wBdiAXgPYoFeu1fuQ5giUTAxCMLz6hy1UdTQ",
        usdt: "TTbXFDcJ9PBFDcT64X6TJhJtMtvVSDYwY7",
    };

    const qrCodes = {
        bitcoin: bitcoinAddress,
        ethereum: ethereumAddress,
        solana: solanaAddress,
        usdt: usdtAddress,
    };

    const iconCodes = {
        bitcoin: bitcoinImg,
        ethereum: ethImg,
        solana: solImg,
        usdt: usdtImg,
    };


    // Modal 
    const [open, setOpen] = useState(false);
    const [render, setRender] = useState(false);
    const [shake, setShake] = useState(false);
    const [modalData, setModalData] = useState({ });

    const closeModal = () => {
        setOpen(false);
        setTimeout(() => setRender(false), 300); 
    };

    const openModalWithData = (data) => {
        setModalData(data);
        setRender(true);
        setTimeout(() => setOpen(true), 10);
    };

    const handleBackdropClick = () => {
        setShake(true);
        setTimeout(() => setShake(false), 220); 
    };

    const emailFunctions = () => {
        if (!user?.email) {
            linkWithGoogle();
        } else {
            sendVerification(user);
        }
    }

    return (<>
      
    <section className="bg-img bg-animate" data-background={backgroundImg}>
        <div className="opacity-full-dark bg-extra-dark-gray"> 
            <ParticlesCanvas />    
        </div>  

        <div className="container-fluid">
            <div className="row no-margin-bottom">

                <div className="col-lg-41 col-md-5 col-12" id="invoice-col">
                    <div className="modal-content" id="modalsend">
                        <div className="brock">
                            <div className="modal-body modal-total">
                                <div className="modal-header" id="discountz">
                                    <h4 className="modal-title" id="modal-amount">
                                        Total: ${total}
                                    </h4>
                                   <button type="button" id="crypto-logo" onClick={handleNextCoin}>
                                        <img src={iconCodes[coin]}  alt="icon-code" />
                                    </button>
                                </div>
                                <CheckoutTimer />
                            </div>

                            <div className="modal-body modal-switch">
                                <div className='icon-div'>
                                    {coins.map(c => (
                                        <button key={c} onClick={() => {setCoin(c); }} 
                                            className={coin === c ? "icon-button this" : "icon-button"}>
                                                <img src={iconCodes[c]} alt={c} className='icon-images' />
                                        </button>
                                    ))}
                                </div>
                            </div>
                            
                            <div className="modal-body modal-crypto">
                                <div style={{ display: 'flex', margin: '10px auto'}}>
                                    <input ref={inputRef} 
                                        type="text" id="text" 
                                        className="form-control" 
                                        value={addresses[coin]}
                                        onChange={handleClickInput}
                                        onClick={handleClickInput}/>
                                    <button type="button" className="butn" id="copy" onClick={handleCopy}>     
                                        {copied ? <>COPIED</> : <>COPY <i className="fas fa-check"></i></>}{" "}
                                    </button>
                                </div>

                                <div className="xzoom">
                                    <img id="span-test" src={qrCodes[coin]} alt="qr-code" />
                                </div>                            
                            </div> 

                        </div>
                    </div>
                    <div className='section-heading'> <h4 /> </div>
                </div>

                <div className="col-lg-70 col-md-7 col-12 center-col" id="table-email">
                    <div className="modal-content" id="modalsend">
                        <div className="brock">

                            <div className="modal-header" id="modal-check" style={{ margin: '2px', borderRadius: '2px' }}>
                                <h4 className="modal-title" id="theno1"> 
                                    {window.innerWidth > 700 ? 
                                        <> Cart: {cart.length}, Total: ${total}. </> : 
                                        <> Bank Logins </>
                                    }
                                </h4>   
                                <button type="button" className="close" id="cart-check">
                                    <img src={moneyImg} alt='' />
                                </button>
                            </div>

                            <div className="modal-body modal-table">
                                <div className="table-responsive">
                            
                                    <Table />
                              
                                </div>
                            </div> 
                        </div>
                    </div>

                </div>
            </div>
        </div>
    </section>


    <section className="bg-img bg-animate" data-background={backgroundImg}>
        <div className="opacity-full-dark bg-extra-dark-gray">
            <ParticlesCanvas />
        </div>  

        <div className="container-fluid">
            <div className="row gallery">
                <ShopCard cart={cart} openModalWithData={openModalWithData} />

                <div className={`${cart.length === 1 ? "col-lg-9" : "col-lg-8"} center-col sm-display-none`}>
                    {componentMap[key] || null}
                </div>

                <div className={cart.length === 1 ? "col-6 one-buttons" : "col-12 two-buttons"}>
                    <div className={cart.length === 1 ? "" : "col-6"}>
                        <hr />
                        <button className="butn" id="pdf" onClick={generatePDF}>
                            Print .PDF
                        </button>
                    </div>

                    <div className={cart.length === 1 ? "" : "col-6"}>
                        <hr />
                        <button className="butn" id="email" onClick={emailFunctions}>
                            {user?.email ? "Send Email" : "Link Email"}
                        </button>
                    </div>
                </div>

            </div>
        </div>        

        <div className='section-heading lg-display-none'><h4 /></div>

        <Footer />

        {render && (
            <CustomModal
                open={open}
                render={render}
                shake={shake}
                modalData={modalData}
                closeModal={closeModal}
                handleBackdropClick={handleBackdropClick}
                viewTop={viewTop}
                navigate={navigate}
                coImg={coImg}
            />
        )}

    </section>

    </>)
}
