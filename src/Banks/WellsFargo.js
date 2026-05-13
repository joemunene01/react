import React, { useState, useEffect, useContext } from "react";
import { CartContext } from "../context/CartContext";
import { useNavigate } from "react-router-dom";

import '../Styles/modal.css';
import bgImage from "../img/wall/wells.jpg";

import savingsImg from "../img/partners/savings.png";
import checkImg from "../img/partners/checking.png";
import allImg from "../img/partners/disc.png";

import theLogoImg from "../img/partners/wells.png";
import coImg from '../img/coin.png';

import { motion, AnimatePresence } from "framer-motion";
import WellsCarousel from "../Cashout/Wells";

import CustomModal from "../Components/CustomModal";
import ParticlesCanvas from "../Components/Particles";
import ProductCard from "../Components/ProductCard";
import FilterButtons from "../Components/FilterButtons";


export default function WellsFargo() {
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

  const [bank, setBank] = useState("Wells Fargo");
  const [website, setWebsite] = useState("https://www.wellsfargo.com");

  const [info1, setInfo1] = useState("Username + Password");
  const [info2, setInfo2] = useState("Account & Routing No");
  const [info3, setInfo3] = useState("S.S.N + Email Access");
  const [info4, setInfo4] = useState("Full Name, Address");

  const items = [
    { id: 1501, type: "savings", balance: 15409, bank, website, info1, info2, info3, info4 },
    { id: 1502, type: "checking", balance: 15834, bank, website, info1, info2, info3, info4 },
    { id: 1503, type: "savings", balance: 16850, bank, website, info1, info2, info3, info4 },
    { id: 1504, type: "savings", balance: 17389, bank, website, info1, info2, info3, info4 },
    { id: 1505, type: "checking", balance: 17634, bank, website, info1, info2, info3, info4 },
    { id: 1506, type: "savings", balance: 17740, bank, website, info1, info2, info3, info4 },
    { id: 1507, type: "savings", balance: 18258, bank, website, info1, info2, info3, info4 },
    { id: 1508, type: "checking", balance: 18564, bank, website, info1, info2, info3, info4 },
    { id: 1509, type: "savings", balance: 18649, bank, website, info1, info2, info3, info4 },
    { id: 1510, type: "checking", balance: 19271, bank, website, info1, info2, info3, info4 },
    { id: 1511, type: "savings", balance: 19408, bank, website, info1, info2, info3, info4 },
    { id: 1512, type: "checking", balance: 19604, bank, website, info1, info2, info3, info4 },
    { id: 1513, type: "checking", balance: 21502, bank, website, info1, info2, info3, info4 },
    { id: 1514, type: "savings", balance: 24152, bank, website, info1, info2, info3, info4 },
    { id: 1515, type: "checking", balance: 25671, bank, website, info1, info2, info3, info4 },
    { id: 1516, type: "savings", balance: 28519, bank, website, info1, info2, info3, info4 },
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

        <WellsCarousel />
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