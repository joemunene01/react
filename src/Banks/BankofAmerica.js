import React, { useState, useEffect, useContext } from "react";
import { CartContext } from "../context/CartContext";
import { useNavigate } from "react-router-dom";

import '../Styles/modal.css';
import bgImage from "../img/wall/america.jpg";

import savingsImg from "../img/partners/savings.png";
import checkImg from "../img/partners/checking.png";
import allImg from "../img/partners/disc.png";

import theLogoImg from "../img/partners/banklogo.png";
import coImg from '../img/coin.png';

import { motion, AnimatePresence } from "framer-motion";
import BoaCarousel from "../Cashout/America";
import AchCarousel from "../Cashout/Ach";

import CustomModal from "../Components/CustomModal";
import ParticlesCanvas from "../Components/Particles";
import ProductCard from "../Components/ProductCard";
import FilterButtons from "../Components/FilterButtons";


export default function BankofAmerica() {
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

  const [bank, setBank] = useState("Bank America");
  const [website, setWebsite] = useState("https://secure.bankofamerica.com/auth/");

  const [info1, setInfo1] = useState("Username + Password");
  const [info2, setInfo2] = useState("Account & Routing No");
  const [info3, setInfo3] = useState("S.S.N + Email Access");
  const [info4, setInfo4] = useState("Full Name, Address");

  const items = [
    { id: 101, type: "savings", balance: 12542, bank, website, info1, info2, info3, info4 },
    { id: 102, type: "checking", balance: 14438, bank, website, info1, info2, info3, info4 },
    { id: 103, type: "savings", balance: 17425, bank, website, info1, info2, info3, info4 },
    { id: 104, type: "savings", balance: 19835, bank, website, info1, info2, info3, info4 },
    { id: 105, type: "checking", balance: 21047, bank, website, info1, info2, info3, info4 },
    { id: 106, type: "savings", balance: 22514, bank, website, info1, info2, info3, info4 },
    { id: 107, type: "savings", balance: 23617, bank, website, info1, info2, info3, info4 },
    { id: 108, type: "checking", balance: 24710, bank, website, info1, info2, info3, info4 },
    { id: 109, type: "savings", balance: 26310, bank, website, info1, info2, info3, info4 },
    { id: 110, type: "checking", balance: 27421, bank, website, info1, info2, info3, info4 },
    { id: 111, type: "savings", balance: 28519, bank, website, info1, info2, info3, info4 },
    { id: 112, type: "savings", balance: 29810, bank, website, info1, info2, info3, info4 },
    { id: 113, type: "checking", balance: 31029, bank, website, info1, info2, info3, info4 },
    { id: 114, type: "savings", balance: 31865, bank, website, info1, info2, info3, info4 },
    { id: 115, type: "checking", balance: 34519, bank, website, info1, info2, info3, info4 },
    { id: 116, type: "savings", balance: 36841, bank, website, info1, info2, info3, info4 },
  ];

  useEffect(() => {    
    document.getElementById("theme").href = "./Styles/style-8.css";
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

        <AchCarousel />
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