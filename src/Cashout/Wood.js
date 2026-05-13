import React, { useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { useLocation } from "react-router-dom";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

import '../Styles/vertical.css';

import woodImg1 from "../img/woodforest/wood1.jpg";
import woodImg2 from "../img/woodforest/wood2.jpg";
import woodImg3 from "../img/woodforest/wood3.jpg";
import woodImg4 from "../img/woodforest/wood4.jpg";
import woodImg51 from '../img/woodforest/wood51.jpg';
import woodImg52 from '../img/woodforest/wood52.jpg';
import woodImg6 from '../img/woodforest/wood6.jpg';
import woodImg7 from "../img/woodforest/wood7.jpg";
import woodImg8 from "../img/woodforest/wood8.jpg";
import woodImg9 from "../img/woodforest/wood9.jpg";

import woodImg10 from "../img/woodforest/wood10.jpg";
import woodImg11 from "../img/woodforest/wood11.jpg";
import woodImg12 from '../img/woodforest/wood12.jpg';
import woodImg13 from "../img/woodforest/wood13.jpg";
import woodImg14 from "../img/woodforest/wood14.jpg";


import tutorialImg from '../img/partners/good.png';
import tutorImage from '../img/partners/tutorial.png';

import { Navigation, Pagination, Autoplay, FreeMode } from "swiper/modules";


export default function WoodCarousel() {
    const location = useLocation();

    const slidesToView = location.pathname === "/checkout" ? 3 : 4;

    const showNavigation = location.pathname === "/checkout" ? false : true;

    return (
        
        <div id="new-carousel">
            <Swiper
                modules={[Autoplay, FreeMode, Pagination, Navigation]}
                slidesPerView={1.2}
                slidesPerGroup={2}
                breakpoints={{
                    768: { slidesPerView: 2.4 },
                    1024: { slidesPerView: slidesToView },
                }}
                loop={false}
                freeMode={true}
                speed={4000} 
                spaceBetween={0}
                navigation={showNavigation}
                pagination={true}
                autoplay={false}>

                <SwiperSlide>  
                    <div className="cd-time-block">
                        <div className="cd-time-content">
                            <img src={tutorImage} className="tutorial-img" alt="" />
                            <p>
                                Direct Deposit to CashApp using Woodforest Bank Log
                                <br />
                                Requirements: <br />
                                Verified cashapp account with history, email access and routing and account number attached
                            </p>
                        </div>
                    </div>
                </SwiperSlide>

                <SwiperSlide> 
                    <div className="cd-time-block">
                        <div className="cd-time-content">
                            <img src={woodImg1} alt="" />
                            <h4>1:</h4>
                            <p>
                                Login to the Woodforest bank log and confirm identity using code sent to the email
                            </p>
                        </div>
                    </div>
                </SwiperSlide>

                <SwiperSlide> 
                    <div className="cd-time-block">
                        <div className="cd-time-content">
                            <img src={woodImg2} alt="" />
                            <h4>2:</h4>
                            <p>
                                I have now logged into the bank log I purchased and it has a balance of $35K
                            </p>
                        </div>
                    </div>
                </SwiperSlide>

                <SwiperSlide>  
                    <div className="cd-time-block">
                        <div className="cd-time-content">
                            <img src={woodImg3} alt="" />
                            <h4>3:</h4>
                            <p>
                                On this next step, 
                                click on Pay Bills.
                            </p>
                        </div>
                    </div>
                </SwiperSlide>

                <SwiperSlide>  
                    <div className="cd-time-block">
                        <div className="cd-time-content">
                            <img src={woodImg4} alt="" />
                            <h4>4:</h4>
                            <p>
                                In Woodforest, you have to put  on a Multi Factor Authenticator on when doing bill Pay
                            </p>
                        </div>
                    </div>
                </SwiperSlide>

                <SwiperSlide> 
                    <div className="cd-time-block">
                        <div className="cd-time-content">
                            <img src={woodImg51} alt="" />
                            <h4>5:</h4>
                            <p>
                                Download the Authenticator on Apple Store
                            </p>
                        </div>
                    </div>
                </SwiperSlide>

                <SwiperSlide>  
                    <div className="cd-time-block">
                        <div className="cd-time-content">
                            <img src={woodImg52} alt="" />
                            <h4>6:</h4>
                            <p>
                                Scan the QR Code on that will be provided on the site to get a code
                            </p>
                        </div>
                    </div>
                </SwiperSlide>

                <SwiperSlide>
                    <div className="cd-time-block">
                        <div className="cd-time-content">
                            <img src={woodImg6} alt="" />
                            <h4>7:</h4>
                            <p>
                                Authenticator added, making the account secure for transfers to prepaid banks
                            </p>
                        </div>
                    </div>
                </SwiperSlide>

                <SwiperSlide>
                    <div className="cd-time-block">
                        <div className="cd-time-content">
                            <img src={woodImg7} alt="" />
                            <h4>8:</h4>
                            <p>
                                Click on Bill Pay again
                            </p>
                        </div>
                    </div>
                </SwiperSlide>

                <SwiperSlide>
                    <div className="cd-time-block">
                        <div className="cd-time-content">
                            <img src={woodImg8} alt="" />
                            <h4>9:</h4>
                            <p>
                                They ask you where the money will be deducted from,
                                Click on Checking Account
                            </p>
                        </div>
                    </div>
                </SwiperSlide>

                <SwiperSlide>
                    <div className="cd-time-block">
                        <div className="cd-time-content">
                            <img src={woodImg9} alt="" />
                            <h4>10:</h4>
                            <p>
                                Click on Add Payee
                            </p>
                        </div>
                    </div>
                </SwiperSlide>

                <SwiperSlide>
                    <div className="cd-time-block">
                        <div className="cd-time-content">
                            <img src={woodImg10} alt="" />
                            <h4>11:</h4>
                            <p>
                                Now put in the name of the person you want to make the transfer to
                            </p>
                        </div>
                    </div>
                </SwiperSlide>

                <SwiperSlide>
                    <div className="cd-time-block">
                        <div className="cd-time-content">
                            <img src={woodImg11} alt="" />
                            <h4>12:</h4>
                            <p>
                                Fill in the Woodforest log with the cashapp account details (Name, AN & RN)
                            </p>
                        </div>
                    </div>
                </SwiperSlide>

                <SwiperSlide>
                    <div className="cd-time-block">
                        <div className="cd-time-content">
                            <img src={woodImg12} alt="" />
                            <h4>13:</h4>
                            <p>
                                Paypee has been added Successfully
                            </p>
                        </div>
                    </div>
                </SwiperSlide>

                <SwiperSlide>
                    <div className="cd-time-block">
                        <div className="cd-time-content">
                            <img src={woodImg13} alt="" />
                            <h4>14:</h4>
                            <p>
                                Set the amount you want to transfer to cashapp,
                                Minimum is $5k and the Max is $20k
                            </p>
                        </div>
                    </div>
                </SwiperSlide>

                <SwiperSlide>
                        <div className="cd-time-block">
                        <div className="cd-time-content">
                            <img src={woodImg14} alt="" />
                            <h4>15:</h4>
                            <p>
                                Payment for $5000 has been sent successfully and will reflect under 24 hours.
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