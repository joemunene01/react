import React, { useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { useLocation } from "react-router-dom";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

import '../Styles/vertical.css';

import boaComp7 from "../img/comp7/boa.jpg";
import bankLogImg from "../img/partners/banklogo.png";
import bankAmerica2 from "../img/bankofamerica/bank-2.jpg";
import bankAmerica3 from "../img/bankofamerica/bank-3.jpg";
import bankAmerica5 from "../img/bankofamerica/bank-5.jpg";

import { Navigation, Pagination, Autoplay, FreeMode } from "swiper/modules";


export default function BoaCarousel() {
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
                            <img src={boaComp7} alt="" />
                            <p>
                                How to Open a Bank of America Account
                            </p>
                        </div>
                    </div>
                </SwiperSlide>

                <SwiperSlide> 
                    <div className="cd-time-block">
                        <div className="cd-time-content">
                            <img src={bankLogImg} alt="" className="tut-imgs" />
                            <h4>1:</h4>
                            <p>
                                Required Tools: SSN , Name, DOB Address information, Good VPN  
                                Create an email matching your SSN details 
                                Front and back of  D.L./Passport/State Identification/Military Identification, U.S Phone
                            </p>
                        </div>
                    </div>
                </SwiperSlide>

                <SwiperSlide> 
                    <div className="cd-time-block">
                        <div className="cd-time-content">
                            <img src={bankLogImg} alt="" className="tut-imgs" />
                            <h4>2:</h4>
                            <p>
                                Connect your 911 or any Good vpn  to your fullz state.
                                <br /> 
                                Then check on https://whoer.net to confirm if your IP is not exposed
                            </p>
                        </div>
                    </div>
                </SwiperSlide>

                <SwiperSlide>  
                    <div className="cd-time-block">
                        <div className="cd-time-content">
                            <img src={bankLogImg} alt="" className="tut-imgs" />
                            <h4>3:</h4>
                            <p>
                                We are going to open up bank of america account, <br />
                                so browse their official website : 'www.bankofamerica.com'
                            </p>
                        </div>
                    </div>
                </SwiperSlide>

                <SwiperSlide>  
                    <div className="cd-time-block">
                        <div className="cd-time-content">
                            <img src={bankLogImg} alt="" className="tut-imgs" />
                            <h4>4:</h4>
                            <p>
                                Locate the Savings button at the top, Click on it, then click on Open Account
                            </p>
                        </div>
                    </div>
                </SwiperSlide>

                <SwiperSlide> 
                    <div className="cd-time-block">
                        <div className="cd-time-content">
                            <img src={bankLogImg} alt="" className="tut-imgs" />
                            <h4>5:</h4>
                            <p>
                                Enter the Zip code that came with your Fullz here and click on Go, and then you'll click on "Open Now"
                            </p>
                        </div>
                    </div>
                </SwiperSlide>

                <SwiperSlide>  
                    <div className="cd-time-block">
                        <div className="cd-time-content">
                            <img src={bankLogImg} alt="" className="tut-imgs" />
                            <h4>7:</h4>
                            <p>
                                Check the box for "Are you a Bank of America Online Banking Customer ?" and click on Go to Application
                            </p>
                        </div>
                    </div>
                </SwiperSlide>

                <SwiperSlide>
                    <div className="cd-time-block">
                        <div className="cd-time-content">
                            <img src={bankLogImg} alt="" className="tut-imgs" />
                            <h4>8:</h4>
                            <p>
                                Click on Continue as our guest
                            </p>
                        </div>
                    </div>
                </SwiperSlide>

                <SwiperSlide>
                    <div className="cd-time-block">
                        <div className="cd-time-content">
                            <img src={bankLogImg} alt="" className="tut-imgs" />
                            <h4>9:</h4>
                            <p>
                                Enter your Google Voice or Text Now Number, put in the email you created matching your SSN details, enter SSN number
                            </p>
                        </div>
                    </div>
                </SwiperSlide>

                <SwiperSlide>
                    <div className="cd-time-block">
                        <div className="cd-time-content">
                            <img src={bankLogImg} alt="" className="tut-imgs" />
                            <h4>10:</h4>
                            <p>
                                At the Employment and Finances section enter like the screenshot above, 
                            </p>
                        </div>
                    </div>
                </SwiperSlide>

                <SwiperSlide>
                    <div className="cd-time-block">
                        <div className="cd-time-content">
                            <img src={bankAmerica2} alt="" />
                            <h4>11:</h4>
                            <p>
                                In here choose Deposit cash or check, Then Choose Yes under "Would you like a new ATM card ?". And click on Continue
                            </p>
                        </div>
                    </div>
                </SwiperSlide>

                <SwiperSlide>
                    <div className="cd-time-block">
                        <div className="cd-time-content">
                            <img src={bankLogImg} alt="" className="tut-imgs" />
                            <h4>12:</h4>
                            <p>
                                Check the agreement box and click on Continue
                            </p>
                        </div>
                    </div>
                </SwiperSlide>

                <SwiperSlide>
                    <div className="cd-time-block">
                        <div className="cd-time-content">
                            <img src={bankLogImg} alt="" className="tut-imgs" />
                            <h4>13:</h4>
                            <p>
                                Do the same thing by checking this agreement box and click on Continue. (They have 3 agreement terms)
                            </p>
                        </div>
                    </div>
                </SwiperSlide>

                <SwiperSlide>
                    <div className="cd-time-block">
                        <div className="cd-time-content">
                            <img src={bankLogImg} alt="" className="tut-imgs" />
                            <h4>14:</h4>
                            <p>
                                Check last agreement box and click on Continue.
                            </p>
                        </div>
                    </div>
                </SwiperSlide>

                <SwiperSlide>
                    <div className="cd-time-block">
                        <div className="cd-time-content">
                            <img src={bankLogImg} alt="" className="tut-imgs" />
                            <h4>15:</h4>
                            <p>
                                Confirm the details you are submitting, if everything is correct click on Submit.
                            </p>
                        </div>
                    </div>
                </SwiperSlide>

                <SwiperSlide>
                    <div className="cd-time-block">
                        <div className="cd-time-content">
                            <img src={bankLogImg} alt="" className="tut-imgs" />
                            <h4>16:</h4>
                            <p>
                                When submitting the your information it will also make sure by also confirming from their database and your ip so make sure your IP is always intact
                            </p>
                        </div>
                    </div>
                </SwiperSlide>

                <SwiperSlide>
                    <div className="cd-time-block">
                        <div className="cd-time-content">
                            <img src={bankLogImg} alt="" className="tut-imgs" />
                            <h4>17:</h4>
                            <p>
                                Time to create an Online ID while Boa confirms our SSN information. so click on CREATE ONLINE ID
                            </p>
                        </div>
                    </div>
                </SwiperSlide>

                <SwiperSlide>
                    <div className="cd-time-block">
                        <div className="cd-time-content">
                            <img src={bankLogImg} alt="" className="tut-imgs" />
                            <h4>18:</h4>
                            <p>
                                Check the agreement box and click Continue.
                            </p>
                        </div>
                    </div>
                </SwiperSlide>

                <SwiperSlide>
                    <div className="cd-time-block">
                        <div className="cd-time-content">
                            <img src={bankLogImg} alt="" className="tut-imgs" />
                            <h4>19:</h4>
                            <p>
                                Again check the agreement box and click Continue.
                            </p>
                        </div>
                    </div>
                </SwiperSlide>

                <SwiperSlide>
                    <div className="cd-time-block">
                        <div className="cd-time-content">
                            <img src={bankAmerica3} alt="" />
                            <h4>20:</h4>
                            <p>
                                Now enter a username and password  you can remember, 
                                you can also save this information
                            </p>
                        </div>
                    </div>
                </SwiperSlide>

                <SwiperSlide>
                    <div className="cd-time-block">
                        <div className="cd-time-content">
                            <img src={bankLogImg} alt="" className="tut-imgs" />
                            <h4>21:</h4>
                            <p>
                                You will see the below if you follow the process well
                            </p>
                        </div>
                    </div>
                </SwiperSlide>

                <SwiperSlide>
                    <div className="cd-time-block">
                        <div className="cd-time-content">
                            <img src={bankLogImg} alt="" className="tut-imgs" />
                            <h4>22:</h4>
                            <p>
                                Now check the email you used for this account. 
                                and click on confirm ( Note you will receive 3 mails check the one that says CONFIRM EMAIL.)
                            </p>
                        </div>
                    </div>
                </SwiperSlide>

                <SwiperSlide>
                    <div className="cd-time-block">
                        <div className="cd-time-content">
                            <img src={bankAmerica5} alt="" />
                            <h4>23:</h4>
                            <p>
                                Email successful confirmed here.
                            </p>
                        </div>
                    </div>
                </SwiperSlide>

                <SwiperSlide>
                    <div className="cd-time-block">
                        <div className="cd-time-content">
                            <img src={bankLogImg} alt="" className="tut-imgs" />
                            <h4>24:</h4>
                            <p>
                                You can try and login  but I will prefer you wait till Boa confirms you on the account. 
                                To login just go to ( www.bankofamerica.com )
                                and enter the username and password  you used in step 21
                            </p>
                        </div>
                    </div>
                </SwiperSlide>

                <SwiperSlide>
                    <div className="cd-time-block">
                        <div className="cd-time-content">
                            <img src={bankLogImg} alt="" className="tut-imgs" />
                            <h4>25:</h4>
                            <p>
                                Again make sure the phone number you used can receive code
                            </p>
                        </div>
                    </div>
                </SwiperSlide>

                <SwiperSlide>
                    <div className="cd-time-block">
                        <div className="cd-time-content">
                            <p>
                                Done !!! Now the above Bank Open up Method can be used to receive any loan you apply for.
                                Lastly with be above method make sure to use your client information. 
                                make sure it matches with any loan move information you are apply for.
                                Enjoy✅✅
                            </p>
                        </div>
                    </div>
                </SwiperSlide>

            </Swiper>

        </div>
    );
}