import React, { useState, useEffect, useContext } from "react";
import { CartContext } from "../context/CartContext";
import { useNavigate } from "react-router-dom";

import '../Styles/modal.css';
import bgImage from "../img/wall/barclays.jpg";

import savingsImg from "../img/partners/savings.png";
import checkImg from "../img/partners/checking.png";
import allImg from "../img/partners/disc.png";

import theLogoImg from "../img/partners/barclays.png";
import coImg from '../img/coin.png';

import { motion, AnimatePresence } from "framer-motion";
import CoinbaseCarousel from "../Cashout/Coinbase";

import CustomModal from "../Components/CustomModal";
import ParticlesCanvas from "../Components/Particles";
import ProductCard from "../Components/ProductCard";
import FilterButtons from "../Components/FilterButtons";


export default function Barclays() {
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

  const [bank, setBank] = useState("Barclays Bank");
  const [website, setWebsite] = useState("https://bank.barclays.co.uk/olb/authlogin/loginAppContainer.do#/identification");

  const [info1, setInfo1] = useState("Card Number + DOB");
  const [info2, setInfo2] = useState("Sortcode + Passcode");
  const [info3, setInfo3] = useState("Memorable Words");
  const [info4, setInfo4] = useState("PINsentry disabled");

  const items = [
    { id: 201, type: "savings", balance: 15702, bank, website, info1, info2, info3, info4 },
    { id: 202, type: "current", balance: 18874, bank, website, info1, info2, info3, info4 },
    { id: 203, type: "savings", balance: 19529, bank, website, info1, info2, info3, info4 },
    { id: 204, type: "savings", balance: 19827, bank, website, info1, info2, info3, info4 },
    { id: 205, type: "current", balance: 21042, bank, website, info1, info2, info3, info4 },
    { id: 206, type: "savings", balance: 24510, bank, website, info1, info2, info3, info4 },
    { id: 207, type: "savings", balance: 25158, bank, website, info1, info2, info3, info4 },
    { id: 208, type: "current", balance: 28415, bank, website, info1, info2, info3, info4 },
    { id: 209, type: "savings", balance: 29824, bank, website, info1, info2, info3, info4 },
    { id: 210, type: "savings", balance: 31054, bank, website, info1, info2, info3, info4 },
    { id: 211, type: "current", balance: 33617, bank, website, info1, info2, info3, info4 },
    { id: 212, type: "savings", balance: 34918, bank, website, info1, info2, info3, info4 },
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

  return (
    <>
      <section className="parallax" style={{ backgroundImage: `url(${bgImage})` }}>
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


      <section className="parallax" style={{ backgroundImage: `url(${bgImage})` }}>
        <div className="bg-layer">
          <div className="overlay"><ParticlesCanvas /></div>
        </div>

        <CoinbaseCarousel />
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