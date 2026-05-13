import React, { useState, useEffect, useContext } from "react";
import { useToast } from "../context/ToastProvider";
import { CartContext } from "../context/CartContext";
import { useLocation } from "react-router-dom";

import fileImg from "../img/partners/file.png";

export default function CustomModal({
    open,
    render,
    shake,
    modalData,
    closeModal,
    handleBackdropClick,
    addToCart,
    viewTop,
    navigate,
    coImg
}) {

    if (!render) return null;

    const location = useLocation();
    
    const isCheckoutPage = location.pathname === "/checkout";

    const { 
        bitcoinPrice, 
        usdtPrice,
        solanaPrice,
        ethereumPrice,

        coin,
        total 
    } = useContext(CartContext);

    const { showToast } = useToast();

    const messages = {
        bitcoin: `${(total / bitcoinPrice).toFixed(5)} BITCOIN`,
        ethereum: `${(total / ethereumPrice).toFixed(5)} Ethereum`,
        solana: `${(total / ethereumPrice).toFixed(5)} SOLANA`,
        usdt: `$${(total / usdtPrice).toFixed(0)} USDT`
    };

    return (
        <>
            <div className={`custom-backdrop ${open ? "show" : ""}`} onClick={handleBackdropClick} />
            
            <div className={`custom-modal ${open ? "show" : ""} ${shake ? "modal-static" : ""}`}>    
                <div className="modal-dialog">
                    <div className="modal-content">

                        <div className="modal-header">
                            <h4 className="modal-title">Bank ${modalData.balance.toLocaleString()}</h4>
                            <button type="button" className="btn-cloze" onClick={closeModal}> </button>      
                        </div>

                        <div className="modal-body">
                            <div className="form-group"> <p>{modalData.website} </p> </div>
                            <div className="form-group"> <p> {modalData.info1} </p> </div>
                            <div className="form-group"> <p> {modalData.info2} </p> </div>
                            <div className="form-group"> <p> {modalData.info3} </p> </div>
                            <div className="form-group"> <p> {modalData.info4} </p> </div>
                            <div className="form-group"> <p> {modalData.bank + ' - [' + modalData.account.toUpperCase() + ']'} </p> </div>
                        </div>

                        <div className="modal-footer">
                            {isCheckoutPage ? 
                                <button className="butn checks" onClick={() => {
                                    showToast(<>{messages[coin]} <br /> Payment Not Detected... <br /></>, "warning");
                                    
                                    setTimeout(() => closeModal(), 3000);

                                    setTimeout(() => viewTop(), 4500);
                                }}> 
                                    Checkout <img src={fileImg} alt="" />
                                </button>
                                : 
                                <button className="butn money" onClick={() => { 
                                    addToCart(modalData); 
                                    setTimeout(() => closeModal(), 1000); 
                                    viewTop(2000); 
                                    setTimeout(() => navigate('/checkout'), 3000); 
                                }}>
                                    Buy ${modalData.price} <img src={coImg} alt="" />
                                </button>
                            }
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}
