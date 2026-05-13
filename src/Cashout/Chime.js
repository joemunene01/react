import React, { useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { useLocation } from "react-router-dom";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

import '../Styles/vertical.css';

import chimeImg1 from "../img/chime/1.jpg";
import chimeImg2 from "../img/chime/2.jpg";
import chimeImg3 from "../img/chime/3.jpg";
import chimeImg4 from "../img/chime/4.jpg";
import chimeImg5 from "../img/chime/5.jpg";
import chimeImg6 from '../img/chime/6.jpg';

import tutorialImg from '../img/partners/good.png';

import { Navigation, Pagination, Autoplay, FreeMode } from "swiper/modules";


export default function ChimeCarousel() {
    const location = useLocation();

    const slidesToView = location.pathname === "/checkout" ? 3 : 4;

    const showNavigation = location.pathname === "/checkout" ? false : true;

    return (
        
        <div id="new-carousel">
            <Swiper
                modules={[Autoplay, FreeMode, Pagination, Navigation]}
                slidesPerView={1.2}
                slidesPerGroup={1}
                breakpoints={{
                    768: { slidesPerView: 2.4 },
                    1024: { slidesPerView: slidesToView },
                }}
                loop={false}
                freeMode={true}
                speed={1000} 
                spaceBetween={0}
                navigation={showNavigation}
                pagination={true}
                autoplay={false}>

                <SwiperSlide>  
                    <div className="cd-time-block">
                        <div className="cd-time-content">
                            <img src={chimeImg1} alt="" />
                            <h4>1:</h4>
                            <p>
                                Open the Cash App on your mobile device.
                                Click on the bank icon on the bottom left corner..
                            </p>
                        </div>
                    </div>
                </SwiperSlide>

                <SwiperSlide> 
                    <div className="cd-time-block">
                        <div className="cd-time-content">
                            <img src={chimeImg2} alt="" />
                            <h4>2:</h4>
                            <p>
                                Select Link bank Option, you will be asked to link a bank using a debit card.
                            </p>
                        </div>
                    </div>     
                </SwiperSlide>

                <SwiperSlide> 
                    <div className="cd-time-block">
                        <div className="cd-time-content">
                            <img src={chimeImg3} alt="" />
                            <h4>3:</h4>
                            <p>
                                Connect any local bank using  debit card number!
                                and select Add Card option to proceed with the steps.
                            </p>
                        </div>
                    </div>
                </SwiperSlide>

                <SwiperSlide>  
                    <div className="cd-time-block">
                        <div className="cd-time-content">
                            <img src={chimeImg4} alt="" />
                            <h4>4:</h4>
                            <p>
                                If you don't have the card number, you can add the bank directly.
                                To do this, click on the No Card option to continue.
                            </p>
                        </div>
                    </div>
                </SwiperSlide>

                <SwiperSlide>  
                    <div className="cd-time-block">
                        <div className="cd-time-content">
                            <img src={chimeImg5} alt="" />
                            <h4>5:</h4>
                            <p>
                                Right after selecting the No Card option, you will be redirected to a new page.
                                Then select your bank, (Chime)
                            </p>
                        </div>
                    </div>
                </SwiperSlide>

                <SwiperSlide> 
                    <div className="cd-time-block">
                        <div className="cd-time-content">
                            <img src={chimeImg6} alt="" />
                            <h4>6:</h4>
                            <p>
                                You'll be asked to enter account details you bought with email access, 
                                Enter the details to link Cash App to Chime.
                            </p>
                        </div>
                    </div>     
                </SwiperSlide>

                <SwiperSlide>  
                    <div className="cd-time-block">
                        <div className="cd-time-content">
                            <img src={tutorialImg} className="tutorial-img" alt="" />
                            <p> 
                                Once you have linked your Chime bank account to the Cash App, you can now add money and fund your Cash App wallet linked directly from the Chime bank log you bought. 
                                Done !!! 
                                Enjoy✅✅
                            </p>
                        </div>
                    </div>
                </SwiperSlide>

            </Swiper>

        </div>
    );
}