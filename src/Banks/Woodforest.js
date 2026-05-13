import React, { useState, useEffect, useContext } from "react";
import { CartContext } from "../context/CartContext";
import { useNavigate } from "react-router-dom";

import '../Styles/modal.css';
import bgImage from "../img/wall/woodforest.jpg";

import savingsImg from "../img/partners/savings.png";
import checkImg from "../img/partners/checking.png";
import allImg from "../img/partners/disc.png";

import theLogoImg from "../img/partners/woodforest.png";
import coImg from '../img/coin.png';

import { motion, AnimatePresence } from "framer-motion";
import WoodCarousel from "../Cashout/Wood";

import CustomModal from "../Components/CustomModal";
import ParticlesCanvas from "../Components/Particles";
import ProductCard from "../Components/ProductCard";
import FilterButtons from "../Components/FilterButtons";


export default function Woodforest() {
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

  const [bank, setBank] = useState("Woodforest");
  const [website, setWebsite] = useState("https://online.woodforest.com/login");

  const [info1, setInfo1] = useState("Username + Password");
  const [info2, setInfo2] = useState("Account & Routing No");
  const [info3, setInfo3] = useState("S.S.N + Email Access");
  const [info4, setInfo4] = useState("Full Name, Address");

  const items = [
    { id: 1601, type: "savings", balance: 15504, bank, website, info1, info2, info3, info4 },
    { id: 1602, type: "checking", balance: 15780, bank, website, info1, info2, info3, info4 },
    { id: 1603, type: "savings", balance: 16734, bank, website, info1, info2, info3, info4 },
    { id: 1604, type: "savings", balance: 17245, bank, website, info1, info2, info3, info4 },
    { id: 1605, type: "checking", balance: 17724, bank, website, info1, info2, info3, info4 },
    { id: 1606, type: "savings", balance: 18207, bank, website, info1, info2, info3, info4 },
    { id: 1607, type: "savings", balance: 18754, bank, website, info1, info2, info3, info4 },
    { id: 1608, type: "checking", balance: 19380, bank, website, info1, info2, info3, info4 },
    { id: 1609, type: "savings", balance: 19752, bank, website, info1, info2, info3, info4 },
    { id: 1610, type: "savings", balance: 21540, bank, website, info1, info2, info3, info4 },
    { id: 1611, type: "savings", balance: 23417, bank, website, info1, info2, info3, info4 },
    { id: 1612, type: "checking", balance: 24619, bank, website, info1, info2, info3, info4 },
    { id: 1613, type: "savings", balance: 25410, bank, website, info1, info2, info3, info4 },
    { id: 1614, type: "savings", balance: 26916, bank, website, info1, info2, info3, info4 },
    { id: 1615, type: "savings", balance: 28491, bank, website, info1, info2, info3, info4 },
    { id: 1616, type: "checking", balance: 29154, bank, website, info1, info2, info3, info4 },
    { id: 1617, type: "checking", balance: 31371, bank, website, info1, info2, info3, info4 },
    { id: 1618, type: "savings", balance: 34712, bank, website, info1, info2, info3, info4 },
  ];

  useEffect(() => {
    document.getElementById("theme").href = "./Styles/style-9.css";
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

        <WoodCarousel />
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