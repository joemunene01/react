import React, { useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { useLocation } from "react-router-dom";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

import '../Styles/vertical.css';

import nfcuImg1 from "../img/navy/nfcu1.jpg";
import nfcuImg2 from "../img/navy/nfcu2.jpg";
import nfcuImg3 from "../img/navy/nfcu3.jpg";
import nfcuImg4 from "../img/navy/nfcu4.jpg";
import nfcuImg6 from '../img/navy/nfcu6.jpg';
import nfcuImg7 from "../img/navy/nfcu7.jpg";
import nfcuImg8 from "../img/navy/nfcu8.jpg";
import nfcuImg9 from "../img/navy/nfcu9.jpg";

import nfcuImg10 from "../img/navy/nfcu10.jpg";
import nfcuImg11 from "../img/navy/nfcu11.jpg";
import nfcuImg12 from '../img/navy/nfcu12.jpg';
import nfcuImg13 from "../img/navy/nfcu13.jpg";
import nfcuImg14 from "../img/navy/nfcu14.jpg";
import nfcuImg15 from "../img/navy/nfcu15.jpg";
import nfcuImg16 from "../img/navy/nfcu16.jpg";
import nfcuImg17 from "../img/navy/nfcu17.jpg";
import nfcuImg18 from "../img/navy/nfcu18.jpg";
import nfcuImg19 from "../img/navy/nfcu19.jpg";

import nfcuImg20 from "../img/navy/nfcu20.jpg";
import nfcuImg21 from "../img/navy/nfcu21.jpg";
import nfcuImg22 from '../img/navy/nfcu22.jpg';
import nfcuImg23 from "../img/navy/nfcu23.jpg";
import nfcuImg24 from "../img/navy/nfcu24.jpg";
import nfcuImg25 from "../img/navy/nfcu25.jpg";
import nfcuImg26 from "../img/navy/nfcu26.jpg";
import nfcuImg27 from "../img/navy/nfcu27.jpg";
import nfcuImg28 from "../img/navy/nfcu28.jpg";

import tutorialImg from '../img/partners/good.png';

import { Navigation, Pagination, Autoplay, FreeMode } from "swiper/modules";


export default function NfcuCarousel() {
    const location = useLocation();

    const slidesToView = location.pathname === "/checkout" ? 3 : 4;

    const showNavigation = location.pathname === "/checkout" ? false : true;

    return (
        
        <div id="new-carousel">
            <Swiper
                modules={[Autoplay, FreeMode, Pagination, Navigation]}
                slidesPerView={1.2}
                slidesPerGroup={3}
                breakpoints={{
                    768: { slidesPerView: 2.4 },
                    1024: { slidesPerView: slidesToView },
                }}
                loop={false}
                freeMode={true}
                speed={6000} 
                spaceBetween={0}
                navigation={showNavigation}
                pagination={true}
                autoplay={false}>

                <SwiperSlide>  
                    <div className="cd-time-block">
                        <div className="cd-time-content">
                            <img src={nfcuImg1} alt="" />
                            <h4>1:</h4>
                            <p>
                                Start by setting your VPNs and RDPs, 
                                Visit N.F.C.U and select become a member.
                                Click on Join now
                            </p>
                        </div>
                    </div>
                </SwiperSlide>

                <SwiperSlide> 
                    <div className="cd-time-block">
                        <div className="cd-time-content">
                            <img src={nfcuImg2} alt="" />
                            <h4>2:</h4>
                            <p>
                                Now select
                                "Im serving or have served in the military
                            </p>
                        </div>
                    </div>
                </SwiperSlide>

                <SwiperSlide> 
                    <div className="cd-time-block">
                        <div className="cd-time-content">
                            <img src={nfcuImg3} alt="" />
                            <h4>3:</h4>
                            <p>
                                Click on LINK A BANK ACCOUNT (u can add cc if it cc u want to work with)
                            </p>
                        </div>
                    </div>
                </SwiperSlide>

                <SwiperSlide>  
                    <div className="cd-time-block">
                        <div className="cd-time-content">
                            <img src={nfcuImg4} alt="" />
                            <h4>4:</h4>
                            <p>
                                Now select 'I'm a veteran'.
                            </p>
                        </div>
                    </div>
                </SwiperSlide>

                <SwiperSlide>  
                    <div className="cd-time-block">
                        <div className="cd-time-content">
                            <img src={nfcuImg6} alt="" />
                            <h4>5:</h4>
                            <p>
                                Select
                                'Retired/still employed'
                            </p>
                        </div>
                    </div>
                </SwiperSlide>

                <SwiperSlide> 
                    <div className="cd-time-block">
                        <div className="cd-time-content">
                            <img src={nfcuImg7} alt="" />
                            <h4>6:</h4>
                            <p>
                                You will see this, 
                                Agree and continue
                            </p>
                        </div>
                    </div>
                </SwiperSlide>

                <SwiperSlide>  
                    <div className="cd-time-block">
                        <div className="cd-time-content">
                            <img src={nfcuImg8} alt="" />
                            <h4>7:</h4>
                            <p>
                                You can begin putting your SSN details in
                            </p>
                        </div>
                    </div>
                </SwiperSlide>

                <SwiperSlide>
                    <div className="cd-time-block">
                        <div className="cd-time-content">
                            <img src={nfcuImg9} alt="" />
                            <h4>8:</h4>
                            <p>
                                The next page 
                                <br />
                                File in the number and email you created and scroll down
                            </p>
                        </div>
                    </div>
                </SwiperSlide>

                <SwiperSlide>
                    <div className="cd-time-block">
                        <div className="cd-time-content">
                            <img src={nfcuImg10} alt="" />
                            <h4>9:</h4>
                            <p> 
                                Under the 'Address type'
                                Select US
                                <br />
                                Fill in your drop's address
                            </p>
                        </div>
                    </div>
                </SwiperSlide>

                <SwiperSlide>
                    <div className="cd-time-block">
                        <div className="cd-time-content">
                            <img src={nfcuImg11} alt="" />
                            <h4>10:</h4>
                            <p>
                                Under 'Zip Code'
                                You will see 'Have you lived at this address longer than 6 months?'
                                Select 'NO'
                            </p>
                        </div>
                    </div>
                </SwiperSlide>

                <SwiperSlide>
                    <div className="cd-time-block">
                        <div className="cd-time-content">
                            <img src={nfcuImg12} alt="" />
                            <h4>11:</h4>
                            <p> 
                                Put in the SSN victim's SSN address as previous address
                            </p>
                        </div>
                    </div>
                </SwiperSlide>

                <SwiperSlide>
                    <div className="cd-time-block">
                        <div className="cd-time-content">
                            <img src={nfcuImg13} alt="" />
                            <h4>12:</h4>
                            <p>
                                Put in the ID either state ID or DL 
                                And select the State
                                <br />
                                If you don’t have the dL or state ID just generate fake one
                            </p>
                        </div>
                    </div>
                </SwiperSlide>

                <SwiperSlide>
                    <div className="cd-time-block">
                        <div className="cd-time-content">
                            <img src={nfcuImg14} alt="" />
                            <h4>13:</h4>
                            <p>
                                Now fill in the Work details that can be be found 
                                the the JOB description side of the website you used to build the SSN fullz
                            </p>
                        </div>
                    </div>
                </SwiperSlide>

                <SwiperSlide>
                    <div className="cd-time-block">
                        <div className="cd-time-content">
                            <img src={nfcuImg15} alt="" />
                            <h4>14:</h4>
                            <p>
                                Now my is a Insurance Broker in Hartford Ins Group so i just filled it
                            </p>
                        </div>
                    </div>
                </SwiperSlide>

                <SwiperSlide>
                    <div className="cd-time-block">
                        <div className="cd-time-content">
                            <img src={nfcuImg16} alt="" />
                            <h4>15:</h4>
                            <p>
                                You can select any of the accounts but mostly just leave it at first one
                            </p>
                        </div>
                    </div>
                </SwiperSlide>

                <SwiperSlide>
                    <div className="cd-time-block">
                        <div className="cd-time-content">
                            <img src={nfcuImg17} alt="" />
                            <h4>16:</h4>
                            <p>
                                Now Navy would want you to fund your account
                                Select 'Mail a check' on
                            </p>
                        </div>
                    </div>
                </SwiperSlide>

                <SwiperSlide>
                    <div className="cd-time-block">
                        <div className="cd-time-content">
                            <img src={nfcuImg18} alt="" />
                            <h4>17:</h4>
                            <p>
                                This next screen you get is this
                                SO just put in the debit card 
                                pin you would like to use and continue
                            </p>
                        </div>
                    </div>
                </SwiperSlide>

                <SwiperSlide>
                    <div className="cd-time-block">
                        <div className="cd-time-content">
                            <img src={nfcuImg19} alt="" />
                            <h4>18:</h4>
                            <p>
                                Now you get to this page and you have to scroll down to agree with Navy Fed terms and conditions which brings you here
                            </p>
                        </div>
                    </div>
                </SwiperSlide>

                <SwiperSlide>
                    <div className="cd-time-block">
                        <div className="cd-time-content">
                            <img src={nfcuImg20} alt="" />
                            <h4>19:</h4>
                            <p>
                                Agree and continue
                            </p>
                        </div>
                    </div>
                </SwiperSlide>

                <SwiperSlide>
                    <div className="cd-time-block">
                        <div className="cd-time-content">
                            <img src={nfcuImg21} alt="" />
                            <h4>20:</h4>
                            <p>
                                The last step is this
                                Here it will be decided if they will approve you instantly or not                
                                SUBMIT APPLICATION
                            </p>
                        </div>
                    </div>
                </SwiperSlide>

                <SwiperSlide>
                    <div className="cd-time-block">
                        <div className="cd-time-content">
                            <img src={nfcuImg22} alt="" />
                            <h4>21:</h4>
                            <p>  
                                See, easy as ABCD dawg,Real Quick💯
                                Now we click on Continue
                            </p>
                        </div>
                    </div>
                </SwiperSlide>

                <SwiperSlide>
                    <div className="cd-time-block">
                        <div className="cd-time-content">
                            <img src={nfcuImg23} alt="" />
                            <h4>22:</h4>
                            <p>
                                Now you set up online banking
                                Which is your preferred username and password
                            </p>
                        </div>
                    </div>
                </SwiperSlide>

                <SwiperSlide>
                    <div className="cd-time-block">
                        <div className="cd-time-content">
                            <img src={nfcuImg24} alt="" />
                            <h4>23:</h4>
                            <p>
                                After you select a Username and password
                                Click on 'Go paperless'
                            </p>
                        </div>
                    </div>
                </SwiperSlide>

                <SwiperSlide>
                    <div className="cd-time-block">
                        <div className="cd-time-content">
                            <img src={nfcuImg25} alt="" />
                            <h4>24:</h4>
                            <p>
                                Now this is a summary of my account details so i will copy and paste them somewhere safe and click on 'SIgn IN'
                            </p>
                        </div>
                    </div>
                </SwiperSlide>

                <SwiperSlide>
                    <div className="cd-time-block">
                        <div className="cd-time-content">
                            <img src={nfcuImg26} alt="" />
                            <h4>25:</h4>
                            <p> 
                                It will open  a new tab and take you to the login page
                                Put in your username and password
                            </p>
                        </div>
                    </div>
                </SwiperSlide>

                <SwiperSlide>
                    <div className="cd-time-block">
                        <div className="cd-time-content">
                            <img src={nfcuImg27} alt="" />
                            <h4>26:</h4>
                            <p> 
                                It will ask you to verify your identity
                                In that case they will send a code(numbers only) to your phone or email.
                            </p>
                        </div>
                    </div>
                </SwiperSlide>

                <SwiperSlide>
                    <div className="cd-time-block">
                        <div className="cd-time-content">
                            <img src={nfcuImg28} alt="" />
                            <h4>27:</h4>
                            <p> 
                                I put in the code and i am in
                                This is my Navyfed Account
                                My drop will receive the card in 7 business days
                            </p>
                        </div>
                    </div>
                </SwiperSlide>

                <SwiperSlide>
                    <div className="cd-time-block">
                        <div className="cd-time-content">
                            <h4>28:</h4>
                            <p>
                                Now you can use name and SSN of the victim to apply for unemployment benefits and use the account numbers to receive your money
                            </p>
                            <img src={tutorialImg} className="tutorial-img" alt="" />
                        </div>
                    </div>
                </SwiperSlide>

            </Swiper>

        </div>
    );
}