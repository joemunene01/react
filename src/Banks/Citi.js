import React, { useState, useEffect, useContext } from "react";
import { CartContext } from "../context/CartContext";
import { useNavigate } from "react-router-dom";

import '../Styles/modal.css';
import bgImage from "../img/wall/citi.jpg";

import savingsImg from "../img/partners/savings.png";
import checkImg from "../img/partners/checking.png";
import allImg from "../img/partners/disc.png";

import theLogoImg from "../img/partners/citilogo.png";
import coImg from '../img/coin.png';

import { motion, AnimatePresence } from "framer-motion";
import WireCarousel from "../Cashout/Wire";

import CustomModal from "../Components/CustomModal";
import ParticlesCanvas from "../Components/Particles";
import ProductCard from "../Components/ProductCard";
import FilterButtons from "../Components/FilterButtons";


export default function Citi() {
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

  const [bank, setBank] = useState("Citi Bank");
  const [website, setWebsite] = useState("https://online.citi.com/");

  const [info1, setInfo1] = useState("Username + Password");
  const [info2, setInfo2] = useState("Account & Routing No");
  const [info3, setInfo3] = useState("S.S.N + Email Access");
  const [info4, setInfo4] = useState("Full Name, Address");

  const items = [
    { id: 601, type: "savings", balance: 15709, bank, website, info1, info2, info3, info4 },
    { id: 602, type: "checking", balance: 17284, bank, website, info1, info2, info3, info4 },
    { id: 603, type: "savings", balance: 17365, bank, website, info1, info2, info3, info4 },
    { id: 604, type: "savings", balance: 17901, bank, website, info1, info2, info3, info4 },
    { id: 605, type: "checking", balance: 18235, bank, website, info1, info2, info3, info4 },
    { id: 606, type: "savings", balance: 18409, bank, website, info1, info2, info3, info4 },
    { id: 607, type: "checking", balance: 18560, bank, website, info1, info2, info3, info4 },
    { id: 608, type: "savings", balance: 18870, bank, website, info1, info2, info3, info4 },
    { id: 609, type: "checking", balance: 19240, bank, website, info1, info2, info3, info4 },
    { id: 610, type: "savings", balance: 19375, bank, website, info1, info2, info3, info4 },
    { id: 611, type: "savings", balance: 19716, bank, website, info1, info2, info3, info4 },
    { id: 612, type: "checking", balance: 19954, bank, website, info1, info2, info3, info4 },
    { id: 613, type: "savings", balance: 21065, bank, website, info1, info2, info3, info4 },
    { id: 614, type: "checking", balance: 23410, bank, website, info1, info2, info3, info4 },
    { id: 615, type: "savings", balance: 27137, bank, website, info1, info2, info3, info4 },
    { id: 616, type: "savings", balance: 29610, bank, website, info1, info2, info3, info4 },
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

        <WireCarousel />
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