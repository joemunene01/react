import React, { useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { useLocation } from "react-router-dom";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

import '../Styles/vertical.css';

import achImg1 from "../img/ach/1.png";
import achImg2 from "../img/ach/2.png";
import achImg3 from "../img/ach/3.png";
import achImg4 from "../img/ach/4.png";
import achImg5 from "../img/ach/5.png";
import achImg6 from '../img/ach/6.png';
import achImg7 from "../img/ach/7.png";
import achImg8 from "../img/ach/8.png";
import achImg9 from "../img/ach/9.png";


import achImg10 from "../img/ach/10.png";
import achImg11 from "../img/ach/11.png";
import achImg12 from '../img/ach/12.png';
import achImg13 from "../img/ach/13.png";
import achImg14 from "../img/ach/14.png";
import achImg15 from "../img/ach/15.png";
import achImg16 from "../img/ach/16.png";
import achImg18 from "../img/ach/18.png";
import achImg19 from "../img/ach/19.png";

import tutorialImg from '../img/partners/good.png';

import { Navigation, Pagination, Autoplay, FreeMode } from "swiper/modules";


export default function AchCarousel() {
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
                            <img src={achImg1} alt="" />
                            <h4>1: </h4>
                            <p>
                                Login to the Bank Drop from client / white head .
                            </p>
                        </div>
                    </div>
                </SwiperSlide>

                <SwiperSlide> 
                    <div className="cd-time-block">
                        <div className="cd-time-content">
                            <img src={achImg2} alt="" />
                            <h4>2: </h4>
                            <p>
                                Click on <b>Transfer</b>, as shown on the image above.
                            </p>
                        </div>
                    </div>
                </SwiperSlide>

                <SwiperSlide> 
                    <div className="cd-time-block">
                        <div className="cd-time-content">
                            <img src={achImg3} alt=""/>
                            <h4>3: </h4>
                            <p>
                                You will see <b>External Accounts</b> there, Click on <b>Add External account</b>
                            </p>
                        </div>
                    </div>
                </SwiperSlide>

                <SwiperSlide>  
                    <div className="cd-time-block">
                        <div className="cd-time-content">
                            <img src={achImg4} alt="" />
                            <h4>4: </h4>
                            <p>
                                Since you're adding a new External account, Click <b>Add a new external account</b>
                            </p>
                        </div>
                    </div>
                </SwiperSlide>

                <SwiperSlide>  
                    <div className="cd-time-block">
                        <div className="cd-time-content">
                            <img src={achImg5} alt="" />
                            <h4>5: </h4>
                            <p>
                                Click on <b>Add account Manually</b>. 
                                Adding log manually (micro deposit way) is the best method.
                            </p>
                        </div>
                    </div>
                </SwiperSlide>

                <SwiperSlide> 
                    <div className="cd-time-block">
                        <div className="cd-time-content">
                            <img src={achImg6}  alt="" />
                            <h4>6: </h4>
                            <p>
                                You'll be asked for Account Number and Routing Number of the external bank
                            </p>
                        </div>
                    </div>
                </SwiperSlide>

                <SwiperSlide>  
                    <div className="cd-time-block">
                        <div className="cd-time-content">
                            <img src={achImg7} alt="" />
                            <h4>7: </h4>
                            <p>
                                After inputting the Log account info, click on <b>Next</b>
                            </p>
                        </div>
                    </div>
                </SwiperSlide>

                <SwiperSlide>
                    <div className="cd-time-block">
                        <div className="cd-time-content">
                            <img src={achImg8} alt="" />
                            <h4>8: </h4>
                            <p> 
                                Click on <b>Send Trial Deposits</b>
                            </p>
                        </div>
                    </div>
                </SwiperSlide>

                <SwiperSlide>
                    <div className="cd-time-block">
                        <div className="cd-time-content">
                            <img src={achImg9} alt="" />
                            <h4>9: </h4>
                            <p> 
                                Two trial deposits will be sent to the hacked log in 1-2 business days.
                            </p>
                        </div>
                    </div>
                </SwiperSlide>

                <SwiperSlide>
                    <div className="cd-time-block">
                        <div className="cd-time-content">
                            <img src={achImg10} alt="" />
                            <h4>10: </h4>
                            <p> 
                                Wait 1-2 business days for the two trial deposits to 
                                be shown in the transaction history.
                            </p>
                        </div>
                    </div>
                </SwiperSlide>

                <SwiperSlide>
                    <div className="cd-time-block">
                        <div className="cd-time-content">
                            <img src={achImg11} alt="" />
                            <h4>11: </h4>
                            <p> 
                                After the 2 days, log in the back of the bank drop, click on Transfer.
                            </p>
                        </div>
                    </div>
                </SwiperSlide>

                <SwiperSlide>
                    <div className="cd-time-block">
                        <div className="cd-time-content">
                            <img src={achImg12} alt="" />
                            <h4>12: </h4>
                            <p> 
                                On external transfer side, 
                                you'll see the hacked log you added, 
                                click on <b>Verify Account</b>
                            </p>
                        </div>
                    </div>
                </SwiperSlide>

                <SwiperSlide>
                    <div className="cd-time-block">
                        <div className="cd-time-content">
                            <img src={achImg13} alt="" />
                            <h4>13: </h4>
                            <p> 
                                A trial deposit is sent to it for verification,
                                to ensure access.
                            </p>
                        </div>
                    </div>
                </SwiperSlide>

                <SwiperSlide>
                    <div className="cd-time-block">
                        <div className="cd-time-content">
                            <img src={achImg14} alt="" />
                            <h4>14: </h4>
                            <p> 
                                External account has been added, its now time to make the transfer!!
                            </p>
                        </div>
                    </div>
                </SwiperSlide>

                <SwiperSlide>
                    <div className="cd-time-block">
                        <div className="cd-time-content">
                            <img src={achImg15} alt="" />
                            <h4>15: </h4>
                            <p> 
                                FROM - the log you just added <br />
                                TO - any account inside the bank drop
                            </p>
                        </div>
                    </div>
                </SwiperSlide>

                <SwiperSlide>
                    <div className="cd-time-block">
                        <div className="cd-time-content">
                            <img src={achImg16} alt="" />
                            <h4>16: </h4>
                            <p>
                                Transfer has been done Successfully !!! 
                            </p>
                        </div>
                    </div>
                </SwiperSlide>

                <SwiperSlide>
                    <div className="cd-time-block">
                        <div className="cd-time-content">
                            <img src={achImg19} alt="" />
                            <h4>17: </h4>
                            <p>
                                Once done well, the money will enter within 1-2 business days. 
                            </p>
                        </div>
                    </div>
                </SwiperSlide>

            </Swiper>

        </div>
    );
}