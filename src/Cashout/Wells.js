import React, { useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { useLocation } from "react-router-dom";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

import '../Styles/vertical.css';

import wellsImg1 from "../img/wells/1.jpg";
import wellsImg2 from "../img/wells/2.jpg";
import wellsImg3 from "../img/wells/3.jpg";
import wellsImg4 from "../img/wells/4.jpg";
import wellsImg5 from "../img/wells/5.jpg";
import wellsImg6 from '../img/wells/6.jpg';
import wellsImg7 from "../img/wells/7.jpg";
import wellsImg8 from '../img/wells/8.jpg';

import tutorialImg from '../img/partners/good.png';

import { Navigation, Pagination, Autoplay, FreeMode } from "swiper/modules";


export default function WellsCarousel() {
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
                            <img src={wellsImg1} alt="" />
                            <h4>1:</h4>
                            <p>
                                Get a log for wire transfer, bill pay. 
                                Having an email access.
                            </p>
                        </div>
                    </div>
                </SwiperSlide>

                <SwiperSlide> 
                    <div className="cd-time-block">
                        <div className="cd-time-content">
                            <img src={wellsImg2} alt="" />
                            <h4>2:</h4>
                            <p>
                                When logged in. Click on “Transfer & Pay”,
                                Then click on “Wire Money”
                            </p>
                        </div>
                    </div>
                </SwiperSlide>

                <SwiperSlide> 
                    <div className="cd-time-block">
                        <div className="cd-time-content">
                            <img src={wellsImg3} alt="" />
                            <h4>3:</h4>
                            <p>
                                This is the next page, shown after about online wires.
                            </p>
                        </div>
                    </div>
                </SwiperSlide>

                <SwiperSlide>  
                    <div className="cd-time-block">
                        <div className="cd-time-content">
                            <img src={wellsImg4} alt="" />
                            <h4>4:</h4>
                            <p>
                                This page shows different options to add info about the recipient
                            </p>
                        </div>
                    </div>
                </SwiperSlide>

                <SwiperSlide>  
                    <div className="cd-time-block">
                        <div className="cd-time-content">
                            <img src={wellsImg5} alt="" />
                            <h4>5:</h4>
                            <p>
                                Here, you will add the recipient information.
                            </p>
                        </div>
                    </div>
                </SwiperSlide>

                <SwiperSlide> 
                    <div className="cd-time-block">
                        <div className="cd-time-content">
                            <img src={wellsImg6} alt="" />
                            <h4>6:</h4>
                            <p>
                                Enter the full details of the owner of the drop account which you are wiring the money into.
                                
                            </p>
                        </div>
                    </div>
                </SwiperSlide>

                <SwiperSlide>  
                    <div className="cd-time-block">
                        <div className="cd-time-content">
                            <img src={wellsImg7} alt="" />
                            <h4>7:</h4>
                            <p>
                                - Review the details of the account the money would be wired into.
                                Click on “Continue”
                            </p>
                        </div>
                    </div>
                </SwiperSlide>

                <SwiperSlide>
                    <div className="cd-time-block">
                        <div className="cd-time-content">
                            <img src={wellsImg8} alt="" />
                            <h4>8:</h4>
                            <p>
                                Add recipient completed 👍,
                                Wire transfers are immediate to prepaid banks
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