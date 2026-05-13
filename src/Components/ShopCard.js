import React from "react";

import coImg from "../img/coin.png";
import theLogoImg from "../img/partners/banklogo.png";

export default function ShopCard({ cart, openModalWithData}) {

  return (
    <>
      {cart.map((item, i) => (
        <div key={i} className="col-lg-3 col-xl-2 col-md-4 col-6 items center-col">
          
          <div className={item.account === "checking" ? "pricing-list highlight" : "pricing-list"}>
            
            <div className="pricing-list-price">
              <h2 className={item.account === "checking" ? "text-white" : ""}>
                ${item.balance}
              </h2>
              <img src={item.img || theLogoImg} className="borderp" alt="" />
            </div>

            <ul>
              <li className={item.account === "checking" ? "text-white" : ""}>{item.website}</li>
              <li className={item.account === "checking" ? "text-white" : ""}>{item.info1}</li>
              <li className={item.account === "checking" ? "text-white" : ""}>{item.info2}</li>
              <li className={item.account === "checking" ? "text-white" : ""}>{item.info3}</li>
              <li className={item.account === "checking" ? "text-white" : ""}>{item.info4}</li>
              <li className={item.account === "checking" ? "text-white" : ""}>{item.bank} {item.account}</li>

              <button
                className="butn white"
                onClick={() =>
                  openModalWithData({
                    id: item.id,
                    balance: item.balance,
                    img: theLogoImg,
                    account: item.account,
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
                Cart ${item.price} <img src={coImg} alt="" />
              </button>

            </ul>
          </div>
        </div>
      ))}
    </>
  );
}