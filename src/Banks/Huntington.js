import React, { useState, useEffect, useContext } from "react";
import { CartContext } from "../context/CartContext";
import { useNavigate } from "react-router-dom";

import '../Styles/modal.css';
import bgImage from "../img/wall/hunt.jpg";
import smImage from "../img/wall/bg.jpg";

import wallImg1 from "../img/wall/hunt.jpg";
import wallImg2 from "../img/wall/hunt2.jpg";

import savingsImg from "../img/partners/savings.png";
import checkImg from "../img/partners/checking.png";
import allImg from "../img/partners/disc.png";

import theLogoImg from "../img/partners/huntington.png";
import coImg from '../img/coin.png';

import { motion, AnimatePresence } from "framer-motion";
import HuntCarousel from "../Cashout/Huntington";

import RevSlider from "../Components/RevSlider";
import CustomModal from "../Components/CustomModal";
import ParticlesCanvas from "../Components/Particles";
import ProductCard from "../Components/ProductCard";
import FilterButtons from "../Components/FilterButtons";


export default function Huntington() {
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

  const [bank, setBank] = useState("Huntington");
  const [website, setWebsite] = useState("https://onlinebanking.huntington.com/rol/Auth/login.aspx");

  const [info1, setInfo1] = useState("Username + Password");
  const [info2, setInfo2] = useState("Account & Routing No");
  const [info3, setInfo3] = useState("S.S.N + Email Access");
  const [info4, setInfo4] = useState("Full Name, Address");

  const items = [
    { id: 701, type: "savings", balance: 12504, bank, website, info1, info2, info3, info4 },
    { id: 702, type: "checking", balance: 13084, bank, website, info1, info2, info3, info4 },
    { id: 703, type: "savings", balance: 15047, bank, website, info1, info2, info3, info4 },
    { id: 704, type: "savings", balance: 17580, bank, website, info1, info2, info3, info4 },
    { id: 705, type: "checking", balance: 18156, bank, website, info1, info2, info3, info4 },
    { id: 706, type: "savings", balance: 18352, bank, website, info1, info2, info3, info4 },
    { id: 707, type: "savings", balance: 18520, bank, website, info1, info2, info3, info4 },
    { id: 708, type: "checking", balance: 18870, bank, website, info1, info2, info3, info4 },
    { id: 709, type: "savings", balance: 18986, bank, website, info1, info2, info3, info4 },
    { id: 710, type: "savings", balance: 19259, bank, website, info1, info2, info3, info4 },
    { id: 711, type: "savings", balance: 19428, bank, website, info1, info2, info3, info4 },
    { id: 712, type: "savings", balance: 19751, bank, website, info1, info2, info3, info4 },
    { id: 713, type: "checking", balance: 19945, bank, website, info1, info2, info3, info4 },
    { id: 714, type: "savings", balance: 21260, bank, website, info1, info2, info3, info4 },
    { id: 715, type: "savings", balance: 21426, bank, website, info1, info2, info3, info4 },
    { id: 716, type: "checking", balance: 21704, bank, website, info1, info2, info3, info4 },
    { id: 717, type: "savings", balance: 23136, bank, website, info1, info2, info3, info4 },
    { id: 718, type: "savings", balance: 24913, bank, website, info1, info2, info3, info4 },
  ];

  useEffect(() => {
    document.getElementById("theme").href = "./Styles/style-2.css";
  }, []);

  const filteredItems = filter === "all" ? items : items.filter((i) => i.type === filter);

  const filterOptions = [
    { key: "checking", label: "CHECKING", img: checkImg, className: "white" },
    { key: "savings", label: "SAVINGS", img: savingsImg, className: "saving" },
    { key: "all", label: "ALL", img: allImg, className: "sm-display-none white" }
  ];

  const slides = [
    { image: wallImg1, title: 'Checking Accounts',},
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

        <HuntCarousel />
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