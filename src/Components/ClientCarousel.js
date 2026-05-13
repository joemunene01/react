import { Swiper, SwiperSlide } from "swiper/react";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

import bankClient from "../img/carousel/bankofamerica.jpg";
import chaseClient from "../img/carousel/chase.jpg";
import chimeClient from "../img/carousel/chime.jpg";
import citiClient from "../img/carousel/citi.jpg";
import huntClient from "../img/carousel/huntington.jpg";
import mtClient from "../img/carousel/mt.png";
import nfcuClient from "../img/carousel/nfcu.png";
import pncClient from "../img/carousel/pnc.png";
import scotiaClient from "../img/carousel/scotia.jpg";
import rbcClient from "../img/carousel/rbc.png";
import tdClient from "../img/carousel/td.png";
import truistClient from "../img/carousel/truist.jpg";
import wellsClient from "../img/carousel/wellsfargo.png";
import woodClient from "../img/carousel/woodforest.jpg";

import { Navigation, Pagination, Autoplay, FreeMode } from "swiper/modules";

export default function ClientCarousel() {
  
  return (
    <div className="clients" id="clients">

      <Swiper
        modules={[Autoplay, FreeMode, Pagination, Navigation]}
        slidesPerView={5}
        loop={false}
        freeMode={true}
        speed={5000} 
        spaceBetween={20}
        navigation={false}
        pagination={false}
        breakpoints={{
          640: {
            slidesPerView: 5, spaceBetween: 15
          },
          768: {
            slidesPerView: 10, spaceBetween: 18.75
          },
          1024: {
            slidesPerView: 15, spaceBetween: 22.5
          },
        }}
        autoplay={{
          delay: 2000, disableOnInteraction: true,
        }}>

        <SwiperSlide> <img alt="" src={bankClient} /> </SwiperSlide>

        <SwiperSlide> <img alt="" src={chimeClient} /> </SwiperSlide>

        <SwiperSlide> <img alt="" src={chaseClient} /> </SwiperSlide>

        <SwiperSlide> <img alt="" src={citiClient} /> </SwiperSlide>

        <SwiperSlide> <img alt="" src={huntClient} /> </SwiperSlide>

        <SwiperSlide> <img alt="" src={mtClient} /> </SwiperSlide>

        <SwiperSlide> <img alt="" src={nfcuClient} /> </SwiperSlide>

        <SwiperSlide> <img alt="" src={pncClient} /> </SwiperSlide>

        <SwiperSlide> <img alt="" src={rbcClient} /> </SwiperSlide>

        <SwiperSlide> <img alt="" src={scotiaClient} /> </SwiperSlide>

        <SwiperSlide> <img alt="" src={tdClient} /> </SwiperSlide>

        <SwiperSlide> <img alt="" src={truistClient} /> </SwiperSlide>

        <SwiperSlide> <img alt="" src={wellsClient} /> </SwiperSlide>

        <SwiperSlide> <img alt="" src={woodClient} /> </SwiperSlide>



        <SwiperSlide> <img alt="" src={bankClient} /> </SwiperSlide>

        <SwiperSlide> <img alt="" src={chimeClient} /> </SwiperSlide>

        <SwiperSlide> <img alt="" src={chaseClient} /> </SwiperSlide>

        <SwiperSlide> <img alt="" src={citiClient} /> </SwiperSlide>

        <SwiperSlide> <img alt="" src={huntClient} /> </SwiperSlide>

        <SwiperSlide> <img alt="" src={mtClient} /> </SwiperSlide>

        <SwiperSlide> <img alt="" src={nfcuClient} /> </SwiperSlide>

        <SwiperSlide> <img alt="" src={pncClient} /> </SwiperSlide>

        <SwiperSlide> <img alt="" src={rbcClient} /> </SwiperSlide>

        <SwiperSlide> <img alt="" src={scotiaClient} /> </SwiperSlide>

        <SwiperSlide> <img alt="" src={tdClient} /> </SwiperSlide>

        <SwiperSlide> <img alt="" src={truistClient} /> </SwiperSlide>

        <SwiperSlide> <img alt="" src={wellsClient} /> </SwiperSlide>

        <SwiperSlide> <img alt="" src={woodClient} /> </SwiperSlide>

      </Swiper>
      
    </div>
  );
}