import React from "react";
import { motion } from "framer-motion";

export default function ProductCard({
  item,
  inCart,
  openModalWithData,
  theLogoImg,
  coImg
}) {

  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.9, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.8 }}
      transition={{ duration: 3 }}
      className={`col-lg-3 col-xl-2 col-md-4 col-6 ${item.type}`}
    >
      <div className={item.type === "checking" || item.type === "current" || item.type === "spending" || item.type === "ultimate" || item.type ==="chequing" ? "pricing-list highlight" : "pricing-list"}>
        <div className="pricing-list-price">
          <h2 className={item.type === "checking" || item.type === "current" || item.type === "spending" || item.type === "ultimate" || item.type ==="chequing" ? "text-white" : ""}>
            ${item.balance.toLocaleString()}
          </h2>
          <img src={theLogoImg} className="borderp" alt="" />
        </div>

        <ul>
          <li className={item.type === "checking" || item.type === "current" || item.type === "spending" || item.type === "ultimate" || item.type ==="chequing" ? "text-white" : ""}>{item.website}</li>
          <li className={item.type === "checking" || item.type === "current" || item.type === "spending" || item.type === "ultimate" || item.type ==="chequing" ? "text-white" : ""}>{item.info1}</li>
          <li className={item.type === "checking" || item.type === "current" || item.type === "spending" || item.type === "ultimate" || item.type ==="chequing" ? "text-white" : ""}>{item.info2}</li>
          <li className={item.type === "checking" || item.type === "current" || item.type === "spending" || item.type === "ultimate" || item.type ==="chequing" ? "text-white" : ""}>{item.info3}</li>
          <li className={item.type === "checking" || item.type === "current" || item.type === "spending" || item.type === "ultimate" || item.type ==="chequing" ? "text-white" : ""}>{item.info4}</li>
          <li className={item.type === "checking" || item.type === "current" || item.type === "spending" || item.type === "ultimate" || item.type ==="chequing" ? "text-white" : ""}>{item.bank} {item.type}</li>

          <button
            className={inCart ? "butn white in-cart" : "butn white"}
            onClick={
              inCart
                ? () => window.location.assign('checkout')
                : () =>
                    openModalWithData({
                      id: item.id,
                      balance: item.balance,
                      img: theLogoImg,
                      account: item.type,
                      bank: item.bank,
                      website: item.website,
                      info1: item.info1,
                      info2: item.info2,
                      info3: item.info3,
                      info4: item.info4,
                      price: Math.floor(item.balance / 47),
                    })
            }
          >
            {inCart ? (
              <>
                Cart ${Math.floor(item.balance / 47)}{" "}
                <img src={theLogoImg} alt="" />
              </>
            ) : (
              <>
                Buy ${Math.floor(item.balance / 47)}{" "}
                <img src={coImg} alt="" />
              </>
            )}
          </button>
        </ul>
      </div>
    </motion.div>
  );
}