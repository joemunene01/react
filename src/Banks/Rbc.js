import React, { useState, useEffect, useContext } from "react";
import { CartContext } from "../context/CartContext";
import { useNavigate } from "react-router-dom";

import '../Styles/modal.css';
import bgImage from "../img/wall/rbc.jpg";

import savingsImg from "../img/partners/savings.png";
import checkImg from "../img/partners/checking.png";
import allImg from "../img/partners/disc.png";

import theLogoImg from "../img/partners/rbc.png";
import coImg from '../img/coin.png';

import { motion, AnimatePresence } from "framer-motion";
import CoinbaseCarousel from "../Cashout/Coinbase";

import CustomModal from "../Components/CustomModal";
import ParticlesCanvas from "../Components/Particles";
import ProductCard from "../Components/ProductCard";
import FilterButtons from "../Components/FilterButtons";


export default function Rbc() {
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

  const [bank, setBank] = useState("RBC Bank");
  const [website, setWebsite] = useState("https://secure.royalbank.com/statics/login-service-ui/index#/full/signin?");

  const [info1, setInfo1] = useState("Username + Password");
  const [info2, setInfo2] = useState("Account & Routing No");
  const [info3, setInfo3] = useState("S.S.N + Email Access");
  const [info4, setInfo4] = useState("Full Name, Address");

  const items = [
    { id: 1101, type: "signature", balance: 16752, bank, website, info1, info2, info3, info4 },
    { id: 1102, type: "chequing", balance: 17450, bank, website, info1, info2, info3, info4 },
    { id: 1103, type: "signature", balance: 17809, bank, website, info1, info2, info3, info4 },
    { id: 1104, type: "signature", balance: 18032, bank, website, info1, info2, info3, info4 },
    { id: 1105, type: "chequing", balance: 18905, bank, website, info1, info2, info3, info4 },
    { id: 1106, type: "signature", balance: 19408, bank, website, info1, info2, info3, info4 },
    { id: 1107, type: "chequing", balance: 21594, bank, website, info1, info2, info3, info4 },
    { id: 1108, type: "signature", balance: 21634, bank, website, info1, info2, info3, info4 },
    { id: 1109, type: "chequing", balance: 23015, bank, website, info1, info2, info3, info4 },
    { id: 1110, type: "signature", balance: 24891, bank, website, info1, info2, info3, info4 },
    { id: 1111, type: "signature", balance: 25419, bank, website, info1, info2, info3, info4 },
    { id: 1112, type: "signature", balance: 27581, bank, website, info1, info2, info3, info4 },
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