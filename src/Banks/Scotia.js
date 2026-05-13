import React, { useState, useEffect, useContext } from "react";
import { CartContext } from "../context/CartContext";
import { useNavigate } from "react-router-dom";

import '../Styles/modal.css';
import bgImage from "../img/wall/scotia.jpg";

import savingsImg from "../img/partners/savings.png";
import checkImg from "../img/partners/checking.png";
import allImg from "../img/partners/disc.png";

import theLogoImg from "../img/partners/scotia.png";
import coImg from '../img/coin.png';

import { motion, AnimatePresence } from "framer-motion";
import AchCarousel from "../Cashout/Ach";

import CustomModal from "../Components/CustomModal";
import ParticlesCanvas from "../Components/Particles";
import ProductCard from "../Components/ProductCard";
import FilterButtons from "../Components/FilterButtons";


export default function Scotia() {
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

  const [bank, setBank] = useState("Scotia Bank");
  const [website, setWebsite] = useState("https://auth.scotiaonline.scotiabank.com/online?");

  const [info1, setInfo1] = useState("Username + Password");
  const [info2, setInfo2] = useState("Account & Routing No");
  const [info3, setInfo3] = useState("Questions & Answers");
  const [info4, setInfo4] = useState("Name+ Email access");

  const items = [
    { id: 1201, type: "ultimate", balance: 16507, bank, website, info1, info2, info3, info4 },
    { id: 1202, type: "preferred", balance: 16905, bank, website, info1, info2, info3, info4 },
    { id: 1203, type: "preferred", balance: 17249, bank, website, info1, info2, info3, info4 },
    { id: 1204, type: "ultimate", balance: 17538, bank, website, info1, info2, info3, info4 },
    { id: 1205, type: "preferred", balance: 18359, bank, website, info1, info2, info3, info4 },
    { id: 1206, type: "preferred", balance: 18805, bank, website, info1, info2, info3, info4 },
    { id: 1207, type: "ultimate", balance: 19384, bank, website, info1, info2, info3, info4 },
    { id: 1208, type: "preferred", balance: 21695, bank, website, info1, info2, info3, info4 },
    { id: 1209, type: "ultimate", balance: 23714, bank, website, info1, info2, info3, info4 },
    { id: 1210, type: "preferred", balance: 24318, bank, website, info1, info2, info3, info4 },
    { id: 1211, type: "preferred", balance: 27821, bank, website, info1, info2, info3, info4 },
    { id: 1212, type: "preferred", balance: 29310, bank, website, info1, info2, info3, info4 },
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