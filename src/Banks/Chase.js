import React, { useState, useEffect, useContext } from "react";
import { CartContext } from "../context/CartContext";
import { useNavigate } from "react-router-dom";

import '../Styles/modal.css';
import bgImage from "../img/wall/chase.jpg";

import savingsImg from "../img/partners/savings.png";
import checkImg from "../img/partners/checking.png";
import allImg from "../img/partners/disc.png";

import theLogoImg from "../img/partners/chase.png";
import coImg from '../img/coin.png';

import { motion, AnimatePresence } from "framer-motion";
import AchCarousel from "../Cashout/Ach";

import CustomModal from "../Components/CustomModal";
import ParticlesCanvas from "../Components/Particles";
import ProductCard from "../Components/ProductCard";
import FilterButtons from "../Components/FilterButtons";


export default function Chase() {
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

  const [bank, setBank] = useState("Chase Bank");
  const [website, setWebsite] = useState("https://secure01b.chase.com/web/auth/dashboard");

  const [info1, setInfo1] = useState("Username + Password");
  const [info2, setInfo2] = useState("Account & Routing No");
  const [info3, setInfo3] = useState("S.S.N + Email Access");
  const [info4, setInfo4] = useState("Full Name, Address");

  const items = [
    { id: 401, type: "savings", balance: 12435, bank, website, info1, info2, info3, info4 },
    { id: 402, type: "checking", balance: 13820, bank, website, info1, info2, info3, info4 },
    { id: 403, type: "savings", balance: 14364, bank, website, info1, info2, info3, info4 },
    { id: 404, type: "savings", balance: 17612, bank, website, info1, info2, info3, info4 },
    { id: 405, type: "checking", balance: 18904, bank, website, info1, info2, info3, info4 },
    { id: 406, type: "savings", balance: 19305, bank, website, info1, info2, info3, info4 },
    { id: 407, type: "savings", balance: 20718, bank, website, info1, info2, info3, info4 },
    { id: 408, type: "checking", balance: 22150, bank, website, info1, info2, info3, info4 },
    { id: 409, type: "savings", balance: 23017, bank, website, info1, info2, info3, info4 },
    { id: 410, type: "savings", balance: 23615, bank, website, info1, info2, info3, info4 },
    { id: 411, type: "checking", balance: 24814, bank, website, info1, info2, info3, info4 },
    { id: 412, type: "savings", balance: 26921, bank, website, info1, info2, info3, info4 },
    { id: 413, type: "savings", balance: 28810, bank, website, info1, info2, info3, info4 },
    { id: 414, type: "savings", balance: 29317, bank, website, info1, info2, info3, info4 },
    { id: 415, type: "checking", balance: 31024, bank, website, info1, info2, info3, info4 },
    { id: 416, type: "savings", balance: 34915, bank, website, info1, info2, info3, info4 },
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