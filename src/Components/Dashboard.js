import React, { useState, useEffect, useContext } from "react";
import { CartContext } from "../context/CartContext";
import { useNavigate } from "react-router-dom";

import bankAmericaPort from "../img/comp7/bankofamerica.jpg";
import barclaysPort from "../img/comp7/barclays.jpg";
import bbvaPort from "../img/comp7/bbva.png";
import chimePort from "../img/comp7/chime.jpg";
import chasePort from "../img/comp7/chase46.jpg";
import citiPort from "../img/comp7/citi4.jpg";
import huntingtonPort from "../img/comp7/huntingtonbank.jpg";
import mtPort from "../img/comp7/mt40.jpg";
import navyPort from "../img/comp7/navy.jpg";
import pncPort from "../img/comp7/pnc7.jpg";
import rbcPort from "../img/comp7/rbc.jpg";
import scotiaPort from "../img/comp7/scotia.jpg";
import tdPort from "../img/comp7/td.jpg";
import truistPort from "../img/comp7/truist.jpg";
import wellsPort from "../img/comp7/wells.jpg";
import woodPort from "../img/comp7/wood3.jpg";

import ChartCarousel from './Owl';

import { motion, AnimatePresence } from "framer-motion"
import { nav } from "framer-motion/client";

export default function Dashboard() {
    const { viewTop } = useContext(CartContext);

    const navigate = useNavigate();

    const banks = [
        {
            name: "B.O.A Bank",
            link: "bankofamerica",
            img: bankAmericaPort,
            checking: "Checking",
            savings: "Savings",
        },
        {
            name: "Barclays ID",
            link: "barclays",
            img: barclaysPort,
            checking: "Current",
            savings: "Savings",
        },
        {
            name: "BBVA Bank",
            link: "bbva",
            img: bbvaPort,
            checking: "Checking",
            savings: "Savings",
        },
        {
            name: "Chime Bank",
            link: "chime",
            img: chimePort,
            checking: "Checking",
            savings: "Savings",
        },
        {
            name: "Chase Bank",
            link: "chase",
            img: chasePort,
            checking: "Checking",
            savings: "Savings",
        },
        {
            name: "Citi Bank",
            link: "citi",
            img: citiPort,
            checking: "Checking",
            savings: "Savings",
        },
        {
            name: "Huntington",
            link: "huntington",
            img: huntingtonPort,
            checking: "Checking",
            savings: "Savings",
        },
        {
            name: "M&T Bank",
            link: "m&t",
            img: mtPort,
            checking: "Checking",
            savings: "Savings",
        },
        {
            name: "Navy Fed",
            link: "navyfederal",
            img: navyPort,
            checking: "Checking",
            savings: "Savings",
        },
        {
            name: "P.N.C Bank",
            link: "pnc",
            img: pncPort,
            checking: "Checking",
            savings: "Savings",
        },
        {
            name: "R.B.C Bank",
            link: "rbc",
            img: rbcPort,
            checking: "Chequing",
            savings: "Signature",
        },
        {
            name: "Scotia Bank",
            link: "scotia",
            img: scotiaPort,
            checking: "Ultimate",
            savings: "7 Preferred",
        },
        {
            name: "T.D Bank",
            link: "td",
            img: tdPort,
            checking: "Checking",
            savings: "Savings",
        },
        {
            name: "Truist Bank",
            link: "truist",
            img: truistPort,
            checking: "Checking",
            savings: "Savings",
        },
        {
            name: "WellsFargo",
            link: "wellsfargo",
            img: wellsPort,
            checking: "Checking",
            savings: "Savings",
        },
        {
            name: "Woodforest",
            link: "woodforest",
            img: woodPort,
            checking: "Checking",
            savings: "Savings",
        },
    ];

    // animation variants
    const container = { hidden: {}, show: { transition: { staggerChildren: 0.1 },}, };
    const item = { hidden: { opacity: 0, y: 40 }, show: { opacity: 1, y: 0, transition: { duration: 1 },},};


  return (
    <>
        <motion.div className="row" variants={container} initial="hidden" animate="show">
            {banks.map((bank) => (
                <motion.div key={bank.link} className="col-lg-2 col-md-4 col-sm-6 col-6" variants={item} whileHover={{ scale: 1.03 }}>
                    <div className="port">
                        <a className="bro" onClick={() => { viewTop(1000); setTimeout(() => navigate(`/${bank.link}`), 1000); }}>
                            <div> <img alt="" src={bank.img} /> </div>
                            <motion.div className="bro-text" initial={{ opacity: 0 }} whileHover={{ opacity: 1 }} transition={{ duration: 0.3 }}>
                                <p>{bank.checking}</p> <br />
                                <p>{bank.savings}</p>
                            </motion.div>
                        </a>
                        <h4>
                            <a 
                                className="butn" 
                                onClick={() => { viewTop(1000); setTimeout(() => navigate(`/${bank.link}`), 1000); }}
                            >
                                {bank.name}
                            </a>
                        </h4>
                    </div>
                </motion.div>
            ))}

            <ChartCarousel />

        </motion.div>
    </>
  )
}
