import { Swiper, SwiperSlide } from "swiper/react";
import { useLocation } from "react-router-dom";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

import '../Styles/vertical.css';

import wireImg1 from "../img/wire/1.png";
import wireImg2 from "../img/wire/2.png";
import wireImg3 from "../img/wire/3.png";
import wireImg4 from "../img/wire/4.png";
import wireImg5 from "../img/wire/5.png";
import wireImg6 from '../img/wire/6.png';
import wireImg7 from "../img/wire/7.png";
import wireImg8 from "../img/wire/8.png";
import wireImg9 from "../img/wire/9.png";

import wireImg10 from "../img/wire/10.png";
import wireImg11 from "../img/wire/11.png";
import wireImg12 from '../img/wire/12.png';
import wireImg13 from "../img/wire/13.png";
import wireImg14 from "../img/wire/14.png";
import wireImg15 from "../img/wire/15.png";
import wireImg16 from "../img/wire/16.png";
import wireImg17 from "../img/wire/17.png";

import tutorialImg from '../img/partners/good.png';

import { Navigation, Pagination, Autoplay, FreeMode } from "swiper/modules";

export default function WireCarousel() {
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
                            <img src={wireImg1} alt="" />
                            <h4>1: </h4>
                            <p>
                                Login to the wire enabled bank log and click, on the
                                'Pay and Transfer' button, 
                            </p>
                        </div>
                    </div>
                </SwiperSlide>

                <SwiperSlide> 
                    <div className="cd-time-block">
                        <div className="cd-time-content">
                            <img src={wireImg2} alt="" />
                            <h4>2: </h4>
                            <p>
                                The next step is to: <br />
                                Click on 'Add a Payee' button, as shown above
                            </p>
                        </div>
                    </div>
                </SwiperSlide>

                <SwiperSlide> 
                    <div className="cd-time-block">
                        <div className="cd-time-content">
                            <img src={wireImg3} alt="" />
                            <h4>3: </h4>
                            <p>
                                You can choose: 
                                <br />
                                United States: Domestic, <br />
                                International: outside U.S 
                            </p>
                        </div>
                    </div>
                </SwiperSlide>

                <SwiperSlide>  
                    <div className="cd-time-block">
                        <div className="cd-time-content">
                            <img src={wireImg4} alt="" />
                            <h4>4: </h4>
                            <p>
                                Tick 'Other Electronic Transfers' and click on 'Next'
                            </p>
                        </div>
                    </div>
                </SwiperSlide>

                <SwiperSlide>  
                    <div className="cd-time-block">
                        <div className="cd-time-content">
                            <img src={wireImg5} alt="" />
                            <h4>5: </h4>
                            <p>
                                Click on 'A Person', you also have the option to send funds to a company
                            </p>
                        </div>
                    </div>
                </SwiperSlide>

                <SwiperSlide> 
                    <div className="cd-time-block">
                        <div className="cd-time-content">
                            <img src={wireImg6} alt="" />
                            <h4>6: </h4>
                            <p>
                                Type the First and Last Name of the Payee/Receiver/Drop
                            </p>
                        </div>
                    </div>
                </SwiperSlide>

                <SwiperSlide>  
                    <div className="cd-time-block">
                        <div className="cd-time-content">
                            <img src={wireImg7} alt="" />
                            <h4>7: </h4>
                            <p>
                                Choose another bank & input account & routine no of payee you're sending 
                                funds to. 
                            </p>
                        </div>
                    </div>
                </SwiperSlide>

                <SwiperSlide>
                    <div className="cd-time-block">
                        <div className="cd-time-content">
                            <img src={wireImg8} alt="" />
                            <h4>8: </h4>
                            <p>
                                Fill in the info as I've done in the image above
                            </p>
                        </div>
                    </div>
                </SwiperSlide>

                <SwiperSlide>
                    <div className="cd-time-block">
                        <div className="cd-time-content">
                            <img src={wireImg9} alt="" />
                            <h4>9: </h4>
                            <p>
                                Review your Payee/Receiver information before adding them as a payee
                            </p>
                        </div>
                    </div>
                </SwiperSlide>

                <SwiperSlide>
                    <div className="cd-time-block">
                        <div className="cd-time-content">
                            <img src={wireImg10} alt="" />
                            <h4>10: </h4>
                            <p>
                                Tick 'Yes it's correct' and click 
                                "Add" button.
                            </p>
                        </div>
                    </div>
                </SwiperSlide>

                <SwiperSlide>
                    <div className="cd-time-block">
                        <div className="cd-time-content">
                            <img src={wireImg11} alt="" />
                            <h4>11: </h4>
                            <p>
                                Our Payee Bank has been added successfully. 
                                Click on 'Send Money Now' 
                            </p>
                        </div>
                    </div>
                </SwiperSlide>

                <SwiperSlide>
                    <div className="cd-time-block">
                        <div className="cd-time-content">
                            <img src={wireImg12} alt="" />
                            <h4>12: </h4>
                            <p>
                                Click on 'Get Started' to enroll in Wire Transfer
                            </p>
                        </div>
                    </div>
                </SwiperSlide>

                <SwiperSlide>
                    <div className="cd-time-block">
                        <div className="cd-time-content">
                            <img src={wireImg13} alt="" />
                            <h4>13: </h4>
                            <p>
                                Accept to all their Terms and Conditions and Click on Next
                            </p>
                        </div>
                    </div>
                </SwiperSlide>

                <SwiperSlide>
                    <div className="cd-time-block">
                        <div className="cd-time-content">
                            <img src={wireImg14} alt="" />
                            <h4>14: </h4>
                            <p>
                                We've successfully enrolled in wire Transfer 
                            </p>
                        </div>
                    </div>
                </SwiperSlide>

                <SwiperSlide>
                    <div className="cd-time-block">
                        <div className="cd-time-content">
                            <img src={wireImg15} alt="" />
                            <h4>15: </h4>
                            <p>
                                Enter the amount you would like to send to the added Payee/Receiver
                            </p>
                        </div>
                    </div>
                </SwiperSlide>

                <SwiperSlide>
                    <div className="cd-time-block">
                        <div className="cd-time-content">
                            <img src={wireImg16} alt="" />
                            <h4>16: </h4>
                            <p>
                                Wire is sent instantly and cannot be reversd so review throught for the last 
                                time.
                            </p>
                        </div>
                    </div>
                </SwiperSlide>

                <SwiperSlide>
                    <div className="cd-time-block">
                        <div className="cd-time-content">
                            <img src={wireImg17} alt="" />
                            <h4>17: </h4>
                            <p>
                                Wire has been sent successfully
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