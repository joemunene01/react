import React, { useState, useEffect, useContext } from "react";
import { CartContext } from "../context/CartContext";
import { useNavigate } from "react-router-dom";

import '../Styles/modal.css';
import bgImage from "../img/wall/chime.jpg";
import smImage from "../img/wall/bg.jpg";

import wallImg1 from "../img/wall/chime.jpg";
import wallImg2 from "../img/wall/chimes.jpg";

import savingsImg from "../img/partners/savings.png";
import checkImg from "../img/partners/checking.png";
import allImg from "../img/partners/disc.png";

import theLogoImg from "../img/partners/chime.jpg";
import coImg from '../img/coin.png';

import { motion, AnimatePresence } from "framer-motion";
import ChimeCarousel from "../Cashout/Chime";

import RevSlider from "../Components/RevSlider";
import CustomModal from "../Components/CustomModal";
import ParticlesCanvas from "../Components/Particles";
import ProductCard from "../Components/ProductCard";
import FilterButtons from "../Components/FilterButtons";


export default function Chime() {
  const [filter, setFilter] = useState("all");
  const { cart, addToCart, isInCart, viewTop } = useContext(CartContext);

  const navigate = useNavigate();

  // Modal 
  const [open, setOpen] = useState(false);
  const [render, setRender] = useState(false);
  const [shake, setShake] = useState(false);
  const [modalData, setModalData] = useState({ });

  const closeModal = () => {
    setOpen(false);
    setTimeout(() => setRender(false), 300); 
  };
  
  const openModalWithData = (data) => {
    setModalData(data);
    setRender(true);
    setTimeout(() => setOpen(true), 10);
  };

  const handleBackdropClick = () => {
    setShake(true);
    setTimeout(() => setShake(false), 220); 
  };

  const [bank, setBank] = useState("Chime Bank");
  const [website, setWebsite] = useState("https://member.chime.com/users/sign_in");

  const [info1, setInfo1] = useState("Username + Password");
  const [info2, setInfo2] = useState("Account & Routing No");
  const [info3, setInfo3] = useState("S.S.N + Email Access");
  const [info4, setInfo4] = useState("Full Name, Address");

  const items = [
    { id: 501, type: "spending", balance: 15267, bank, website, info1, info2, info3, info4 },
    { id: 502, type: "savings", balance: 16450, bank, website, info1, info2, info3, info4 },
    { id: 503, type: "savings", balance: 17230, bank, website, info1, info2, info3, info4 },
    { id: 504, type: "spending", balance: 17940, bank, website, info1, info2, info3, info4 },
    { id: 505, type: "savings", balance: 18420, bank, website, info1, info2, info3, info4 },
    { id: 506, type: "savings", balance: 18329, bank, website, info1, info2, info3, info4 },
    { id: 507, type: "savings", balance: 18605, bank, website, info1, info2, info3, info4 },
    { id: 508, type: "spending", balance: 18907, bank, website, info1, info2, info3, info4 },
    { id: 509, type: "savings", balance: 19032, bank, website, info1, info2, info3, info4 },
    { id: 510, type: "savings", balance: 19242, bank, website, info1, info2, info3, info4 },
    { id: 511, type: "savings", balance: 19537, bank, website, info1, info2, info3, info4 },
    { id: 512, type: "savings", balance: 19735, bank, website, info1, info2, info3, info4 },
    { id: 513, type: "savings", balance: 23316, bank, website, info1, info2, info3, info4 },
    { id: 514, type: "spending", balance: 24512, bank, website, info1, info2, info3, info4 },
    { id: 515, type: "savings", balance: 26102, bank, website, info1, info2, info3, info4 },
    { id: 516, type: "savings", balance: 29814, bank, website, info1, info2, info3, info4 },
  ];

  useEffect(() => {
    document.getElementById("theme").href = "./Styles/style-8.css";
  }, []);

  const filteredItems = filter === "all" ? items : items.filter((i) => i.type === filter);

  const filterOptions = [
    { key: "spending", label: "SPENDING", img: checkImg, className: "white" },
    { key: "savings", label: "SAVINGS", img: savingsImg, className: "saving" },
    { key: "all", label: "ALL", img: allImg, className: "sm-display-none white" }
  ];

  const slides = [
    { image: wallImg1, title: 'Spending Accounts',},
    { image: wallImg2, title: 'Savings Accounts',}
  ];

  return (
    <>
      <RevSlider slides={slides} autoPlayInterval={5000} />

      <section className="parallax" id="next-section" style={{ backgroundImage: `url(${smImage})` }}>
        <div className="bg-layer">
          <div className="overlay"> 
            <ParticlesCanvas />
          </div>
        </div>

        <div className="content-layer">
          <div className="container-fluid">

            <FilterButtons
              filter={filter}
              setFilter={setFilter}
              options={filterOptions}
              checkImg={checkImg}
              savingsImg={savingsImg}
              allImg={allImg}
            />

            <div className="row gallery text-center width-100 product-grid">
              <AnimatePresence>
                {filteredItems.map((item) => {
                  const inCart = isInCart(item.id);

                  return (
                    <ProductCard
                      key={item.id}
                      item={item}
                      inCart={inCart}
                      openModalWithData={openModalWithData}
                      theLogoImg={theLogoImg}
                      coImg={coImg}
                    />
                  );
                })}
              </AnimatePresence>
            </div>
          </div>

          <div className="section-heading">
            <h4> Method Guide </h4>
          </div>
        </div>
      </section>


      <section className="parallax" style={{ backgroundImage: `url(${smImage})` }}>
        <div className="bg-layer">
          <div className="overlay"><ParticlesCanvas /></div>
        </div>

        <ChimeCarousel />
      </section>


      {render && (
        <CustomModal
          open={open}
          render={render}
          shake={shake}
          modalData={modalData}
          closeModal={closeModal}
          handleBackdropClick={handleBackdropClick}
          addToCart={addToCart}
          viewTop={viewTop}
          navigate={navigate}
          coImg={coImg}
        />
      )}
    </>
  );
}