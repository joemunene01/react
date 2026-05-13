import React, { useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { useLocation } from "react-router-dom";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

import '../Styles/vertical.css';

import huntImg1 from "../img/huntington/1.jpg";
import huntImg2 from "../img/huntington/2.jpg";
import huntImg3 from "../img/huntington/3.jpg";
import huntImg4 from "../img/huntington/4.jpg";
import huntImg5 from "../img/huntington/5.jpg";
import huntImg6 from '../img/huntington/6.jpg';
import huntImg7 from "../img/huntington/7.jpg";
import huntImg8 from "../img/huntington/8.jpg";
import huntImg9 from "../img/huntington/9.jpg";

import huntImg10 from "../img/huntington/10.jpg";
import huntImg11 from "../img/huntington/11.jpg";
import huntImg12 from '../img/huntington/12.jpg';
import huntImg13 from "../img/huntington/13.jpg";
import huntImg14 from "../img/huntington/14.jpg";
import huntImg15 from "../img/huntington/15.jpg";
import huntImg16 from "../img/huntington/16.jpg";
import huntImg17 from "../img/huntington/17.jpg";
import huntImg18 from "../img/huntington/18.jpg";

import tutorialImg from '../img/partners/good.png';

import { Navigation, Pagination, Autoplay, FreeMode } from "swiper/modules";


export default function HuntCarousel() {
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
                            <img src={huntImg1} alt="" />
                            <h4>1:</h4>
                            <p>
                                Direct deposit to cashapp. <br />
                                Connect your SOCKS, RDP or VPN and then login to the
                                hacked bank log.
                            </p>
                        </div>
                    </div>
                </SwiperSlide>

                <SwiperSlide> 
                    <div className="cd-time-block">
                        <div className="cd-time-content">
                            <img src={huntImg2} alt="" />
                            <h4>2:</h4>
                            <p>
                                After filling in your username and password, a 
                                verification code will either be sent to the phone/email attached.
                            </p>
                        </div>
                    </div>
                </SwiperSlide>

                <SwiperSlide> 
                    <div className="cd-time-block">
                        <div className="cd-time-content">
                            <img src={huntImg3} alt="" />
                            <h4>3:</h4>
                            <p>
                                Once the verification code is sent to the email attached, 
                                you get it and input it here, then you click Continue
                            </p>
                        </div>
                    </div>
                </SwiperSlide>

                <SwiperSlide>  
                    <div className="cd-time-block">
                        <div className="cd-time-content">
                            <img src={huntImg4} alt="" />
                            <h4>4:</h4>
                            <p>
                                Choose the first option, so you won't be asked for the verification code
                                the next time you try to login 
                            </p>
                        </div>
                    </div>
                </SwiperSlide>

                <SwiperSlide>  
                    <div className="cd-time-block">
                        <div className="cd-time-content">
                            <img src={huntImg5} alt="" />
                            <h4>5:</h4>
                            <p>
                                This is how the homepage / dashboard looks like after you've 
                                successfully logged onto the bank log
                            </p>
                        </div>
                    </div>
                </SwiperSlide>

                <SwiperSlide> 
                    <div className="cd-time-block">
                        <div className="cd-time-content">
                            <img src={huntImg6} alt="" />
                            <h4>6:</h4>
                            <p>
                                Now click on Payment at the top menu, when the drop-down comes then click 
                                "Add Payee"
                            </p>
                        </div>
                    </div>
                </SwiperSlide>

                <SwiperSlide>  
                    <div className="cd-time-block">
                        <div className="cd-time-content">
                            <img src={huntImg7} alt="" />
                            <h4>7:</h4>
                            <p>
                                This is the "Add Payee Section", where we gonna add 
                                the client info or where the money will be going.
                            </p>
                        </div>
                    </div>
                </SwiperSlide>

                <SwiperSlide>
                    <div className="cd-time-block">
                        <div className="cd-time-content">
                            <img src={huntImg8} alt="" />
                            <h4>8:</h4>
                            <p>
                                Click on the payee type, and then choose "Pay a person"
                            </p>
                        </div>
                    </div>
                </SwiperSlide>

                <SwiperSlide>
                    <div className="cd-time-block">
                        <div className="cd-time-content">
                            <img src={huntImg9} alt="" />
                            <h4>9:</h4>
                            <p>
                                Fill in the info as you have done above, you can put any 
                                name there, put your client phone number there. 
                            </p>
                        </div>
                    </div>
                </SwiperSlide>

                <SwiperSlide>
                    <div className="cd-time-block">
                        <div className="cd-time-content">
                            <img src={huntImg10} alt="" />
                            <h4>10:</h4>
                            <p>
                                After you've ticked the small box, input the Account 
                                number& Routine number of the prepaid card
                            </p>
                        </div>
                    </div>
                </SwiperSlide>

                <SwiperSlide>
                    <div className="cd-time-block">
                        <div className="cd-time-content">
                            <img src={huntImg11} alt="" />
                            <h4>11:</h4>
                            <p>
                                Fill in the info as I've done
                            </p>
                        </div>
                    </div>
                </SwiperSlide>

                <SwiperSlide>
                    <div className="cd-time-block">
                        <div className="cd-time-content">
                            <img src={huntImg12} alt="" />
                            <h4>12:</h4>
                            <p>
                                Click on "Add Payee"
                            </p>
                        </div>
                    </div>
                </SwiperSlide>

                <SwiperSlide>
                    <div className="cd-time-block">
                        <div className="cd-time-content">
                            <img src={huntImg13} alt="" />
                            <h4>13:</h4>
                            <p>
                                Prepaid bank info (Payee) has been added successfully
                            </p>
                        </div>
                    </div>
                </SwiperSlide>

                <SwiperSlide>
                    <div className="cd-time-block">
                        <div className="cd-time-content">
                            <img src={huntImg14} alt="" />
                            <h4>14:</h4>
                            <p>
                                Now go to Pay Bills (Where the Direct Deposit payee was added)
                            </p>
                        </div>
                    </div>
                </SwiperSlide>

                <SwiperSlide>
                    <div className="cd-time-block">
                        <div className="cd-time-content">
                            <img src={huntImg15} alt="" />
                            <h4>15:</h4>
                            <p>
                            Choose date to send payment, money delivers in 2 days. <br />
                            Daily limit is $20,00
                            </p>
                        </div>
                    </div>
                </SwiperSlide>

                <SwiperSlide>
                    <div className="cd-time-block">
                        <div className="cd-time-content">
                            <img src={huntImg16} alt="" />
                            <h4>16:</h4>
                            <p>
                                Review to make sure informations are all correct, 
                                then click on Confirm Payment. 
                            </p>
                        </div>
                    </div>
                </SwiperSlide>

                <SwiperSlide>
                    <div className="cd-time-block">
                        <div className="cd-time-content">
                            <img src={huntImg17} alt="" />
                            <h4>17:</h4>
                            <p>
                                The Direct Deposit payment has been successfully sent. 
                            </p>
                        </div>
                    </div>
                </SwiperSlide>

                <SwiperSlide>
                    <div className="cd-time-block">
                        <div className="cd-time-content">
                            <img src={huntImg18} alt="" />
                            <h4>18:</h4>
                            <p>
                                You can view the sent payment by clicking on scheduled Payments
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