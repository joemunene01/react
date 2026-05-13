import React, { useState, useEffect, useContext } from "react";
import { CartContext } from "../context/CartContext";
import { useNavigate } from "react-router-dom";

import '../Styles/modal.css';
import bgImage from "../img/wall/nfcu.jpg";

import savingsImg from "../img/partners/savings.png";
import checkImg from "../img/partners/checking.png";
import allImg from "../img/partners/disc.png";

import theLogoImg from "../img/partners/navy.png";
import coImg from '../img/coin.png';

import { motion, AnimatePresence } from "framer-motion";
import NfcuCarousel from "../Cashout/Nfcu";

import CustomModal from "../Components/CustomModal";
import ParticlesCanvas from "../Components/Particles";
import ProductCard from "../Components/ProductCard";
import FilterButtons from "../Components/FilterButtons";


export default function NavyFederal() {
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

  const [bank, setBank] = useState("Navy Federal");
  const [website, setWebsite] = useState("https://my.navyfederal.org/NFOAA_Auth/login.jsp");

  const [info1, setInfo1] = useState("Username + Password");
  const [info2, setInfo2] = useState("Account & Routing No");
  const [info3, setInfo3] = useState("S.S.N + Email Access");
  const [info4, setInfo4] = useState("Full Name, Address");

  const items = [
    { id: 901, type: "savings", balance: 15438, bank, website, info1, info2, info3, info4 },
    { id: 902, type: "checking", balance: 16750, bank, website, info1, info2, info3, info4 },
    { id: 903, type: "savings", balance: 17304, bank, website, info1, info2, info3, info4 },
    { id: 904, type: "savings", balance: 17536, bank, website, info1, info2, info3, info4 },
    { id: 905, type: "checking", balance: 17952, bank, website, info1, info2, info3, info4 },
    { id: 906, type: "savings", balance: 18450, bank, website, info1, info2, info3, info4 },
    { id: 907, type: "checking", balance: 18604, bank, website, info1, info2, info3, info4 },
    { id: 908, type: "savings", balance: 18930, bank, website, info1, info2, info3, info4 },
    { id: 909, type: "checking", balance: 19207, bank, website, info1, info2, info3, info4 },
    { id: 910, type: "savings", balance: 19754, bank, website, info1, info2, info3, info4 },
    { id: 911, type: "savings", balance: 19883, bank, website, info1, info2, info3, info4 },
    { id: 912, type: "checking", balance: 21054, bank, website, info1, info2, info3, info4 },
    { id: 913, type: "savings", balance: 24310, bank, website, info1, info2, info3, info4 },
    { id: 914, type: "checking", balance: 26107, bank, website, info1, info2, info3, info4 },
    { id: 915, type: "savings", balance: 27810, bank, website, info1, info2, info3, info4 },
    { id: 916, type: "savings", balance: 30913, bank, website, info1, info2, info3, info4 },
  ];

  useEffect(() => {
    document.getElementById("theme").href = "./Styles/style-0.css";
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

        <NfcuCarousel />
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