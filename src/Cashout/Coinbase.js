import React, { useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { useLocation } from "react-router-dom";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

import '../Styles/vertical.css';

import coinImg1 from "../img/coinbase/1.jpg";
import coinImg2 from "../img/coinbase/2.jpg";
import coinImg3 from "../img/coinbase/3.jpg";
import coinImg4 from "../img/coinbase/4.jpg";
import coinImg5 from "../img/coinbase/5.jpg";
import coinImg6 from '../img/coinbase/6.jpg';

import tutorialImg from '../img/partners/good.png';

import { Navigation, Pagination, Autoplay, FreeMode } from "swiper/modules";


export default function CoinbaseCarousel() {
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
                            <img src={coinImg1} alt="" />
                            <h4>1:</h4>
                            <p>
                                Link bank log with coinbase, 
                                You tap on your profile.
                            </p>
                        </div>
                    </div>
                </SwiperSlide>

                <SwiperSlide> 
                    <div className="cd-time-block">
                        <div className="cd-time-content">
                            <img src={coinImg2} alt="" />
                            <h4>2:</h4>
                            <p>
                                Select Settings
                                <br />
                                On the payment methods, choose "Add Payment Method"
                            </p>
                        </div>
                    </div>
                </SwiperSlide>

                <SwiperSlide> 
                    <div className="cd-time-block">
                        <div className="cd-time-content">
                            <img src={coinImg3} alt="" />
                            <h4>3:</h4>
                            <p>
                                Click on Bank Account since it's a local bank we are working with
                            </p>
                        </div>
                    </div>
                </SwiperSlide>

                <SwiperSlide>  
                    <div className="cd-time-block">
                        <div className="cd-time-content">
                            <img src={coinImg4} alt="" />
                            <h4>4:</h4>
                            <p>
                                When this prompt appears, you just click on Continue.
                                <br />
                                Always make sure you purchase bank logs that come with email access.
                            </p>
                        </div>
                    </div>
                </SwiperSlide>

                <SwiperSlide>  
                    <div className="cd-time-block">
                        <div className="cd-time-content">
                            <img src={coinImg5} alt="" />
                            <h4>5:</h4>
                            <p>
                                Now with Coinbase I recommend you use Chime or Chase Bank log that comes with email access
                            </p>
                        </div>
                    </div>
                </SwiperSlide>

                <SwiperSlide> 
                    <div className="cd-time-block">
                        <div className="cd-time-content">
                            <img src={coinImg6} alt="" />
                            <h4>6:</h4>
                            <p>
                                Enter Online Access from the log you purchased,
                                send verification code to email and link it instantly.
                                -$5k to $20k depending on the limit
                            </p>
                        </div>
                    </div>
                </SwiperSlide>

                <SwiperSlide>  
                    <div className="cd-time-block">
                        <div className="cd-time-content">
                            <h4>Last Step</h4>
                            <p> 
                                Done !!! 
                                Enjoy✅✅
                            </p>
                            <img src={tutorialImg} className="tutorial-img" alt="" />
                        </div>
                    </div>
                </SwiperSlide>

            </Swiper>

        </div>
    );
}