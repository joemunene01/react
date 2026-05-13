import React, { useState, useEffect, useContext } from "react";
import { CartContext } from "../context/CartContext";
import { useNavigate } from "react-router-dom";

import '../Styles/home.css';

import cartMoney1 from '../img/partners/money.png';
import cartMoney2 from "../img/partners/stat.png";
import faqImgHead from "../img/partners/faq.png";
import backgroundImg from "../img/wall/home.jpg";

import Table from "../Components/Table";
import Footer from "../Components/Footer";
import Alerts from "../Components/Alerts";
import Counters from "../Components/Counter";
import Dashboard from "../Components/Dashboard";
import ParticlesCanvas from "../Components/Particles";


export default function Home() {
    const { cart, total, viewTop } = useContext(CartContext);

    const navigate = useNavigate();

    useEffect(() => {
        const elements = document.querySelectorAll("[data-background]");
        elements.forEach(el => {
            const bg = el.getAttribute("data-background");
            if (bg) { el.style.backgroundImage = `url(${bg})`; }
        });

        document.getElementById("theme").href = "./Styles/style-7.css";

        if(localStorage.getItem("timerSet")) {
            localStorage.removeItem("timerSet");
        } 
    }, []);


    return ( 
        <>

            <section className="bg-img bg-animate" data-background={backgroundImg}>
                <div className="opacity-full-dark bg-extra-dark-gray">
                    <ParticlesCanvas />
                </div>  

                <div className="container-fluid">
                    <Dashboard />
                </div>

                <div className="section-heading lg-display-none" style={{ margin: '-15px auto -5px'}}>
                    <h4 />
                </div>
            </section>

            <section className="bg-img bg-animate" data-background={backgroundImg}>
                <div className="opacity-full-dark bg-extra-dark-gray">
                    <ParticlesCanvas />
                </div>  

                <div className="container-fluid">
                    <div className="row">
                        
                        <div className="col-lg-8 col-12 center-col">
                            <div className="modal-content" id="modalsend">
                                <div className="brock">
                                    <div className="modal-header" id="modal-check">
                                        <h4 id="modal-h4"> Bank Logins </h4>   
                                        <button type="button" className="close" id="cart-money">
                                            <img src={cartMoney1} alt='' />
                                        </button>
                                    </div>
                                    <div className="modal-body" style={{ margin: "1.4px" }}>
                                        <div className="table-responsive">
                                            <Table />
                                        </div>
                                    </div> 
                                </div>
                            </div>
                            <div className="section-heading lg-display-none">
                                <h4 />
                            </div>
                        </div>

                        <div className="col-lg-4 col-12">
                            <div className="modal-content" id="modalsend">
                                <div className="brock">
                                    <div className="modal-header" id="modal-check">
                                        <h4 id="modal-h4"> Notifications </h4>   
                                        <button type="button" className="close" id="cart-money">
                                            <img src={cartMoney2} alt="" />
                                        </button>
                                    </div>
                                    <div className="modal-body" style={{ margin: '2px 1px' }}>
                                        <Alerts />
                                    </div> 
                                </div>
                            </div>
                            <div className="section-heading sm-display-none">
                                <h4 />
                            </div>
                        </div>

                        <Counters />

                    </div>
                </div>

                <Footer />
                
            </section>

        </>
    )
}
