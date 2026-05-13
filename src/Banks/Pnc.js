import React, { useState, useEffect, useContext } from "react";
import { CartContext } from "../context/CartContext";
import { useNavigate } from "react-router-dom";

import '../Styles/modal.css';
import bgImage from "../img/wall/pnc.jpg";

import savingsImg from "../img/partners/savings.png";
import checkImg from "../img/partners/checking.png";
import allImg from "../img/partners/disc.png";

import theLogoImg from "../img/partners/pnclogo.png";
import coImg from '../img/coin.png';

import { motion, AnimatePresence } from "framer-motion";
import CoinbaseCarousel from "../Cashout/Coinbase";

import CustomModal from "../Components/CustomModal";
import ParticlesCanvas from "../Components/Particles";
import ProductCard from "../Components/ProductCard";
import FilterButtons from "../Components/FilterButtons";


export default function Pnc() {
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

  const [bank, setBank] = useState("PNC Bank");
  const [website, setWebsite] = useState("https://www.onlinebanking.pnc.com/");

  const [info1, setInfo1] = useState("Username + Password");
  const [info2, setInfo2] = useState("Account & Routing No");
  const [info3, setInfo3] = useState("S.S.N + Email Access");
  const [info4, setInfo4] = useState("Full Name, Address");

  const items = [
    { id: 1001, type: "savings", balance: 15230, bank, website, info1, info2, info3, info4 },
    { id: 1002, type: "checking", balance: 15904, bank, website, info1, info2, info3, info4 },
    { id: 1003, type: "savings", balance: 16309, bank, website, info1, info2, info3, info4 },
    { id: 1004, type: "savings", balance: 16836, bank, website, info1, info2, info3, info4 },
    { id: 1005, type: "checking", balance: 17450, bank, website, info1, info2, info3, info4 },
    { id: 1006, type: "savings", balance: 17856, bank, website, info1, info2, info3, info4 },
    { id: 1007, type: "savings", balance: 18021, bank, website, info1, info2, info3, info4 },
    { id: 1008, type: "checking", balance: 18647, bank, website, info1, info2, info3, info4 },
    { id: 1009, type: "savings", balance: 18752, bank, website, info1, info2, info3, info4 },
    { id: 1010, type: "savings", balance: 19360, bank, website, info1, info2, info3, info4 },
    { id: 1011, type: "savings", balance: 19675, bank, website, info1, info2, info3, info4 },
    { id: 1012, type: "savings", balance: 19730, bank, website, info1, info2, info3, info4 },
    { id: 1013, type: "checking", balance: 21598, bank, website, info1, info2, info3, info4 },
    { id: 1014, type: "savings", balance: 24614, bank, website, info1, info2, info3, info4 },
    { id: 1015, type: "savings", balance: 27051, bank, website, info1, info2, info3, info4 },
    { id: 1016, type: "savings", balance: 28816, bank, website, info1, info2, info3, info4 },
    { id: 1017, type: "checking", balance: 31214, bank, website, info1, info2, info3, info4 },
    { id: 1018, type: "savings", balance: 34108, bank, website, info1, info2, info3, info4 },
  ];

  useEffect(() => {
    document.getElementById("theme").href = "./Styles/style-7.css";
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