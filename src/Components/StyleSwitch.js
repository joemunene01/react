import { useState } from "react";

import logo1 from "../img/logos/logo1.png";
import logo2 from "../img/logos/logo2.png";
import logo3 from "../img/logos/logo3.png";
import logo4 from "../img/logos/logo4.png";
import logo5 from "../img/logos/logo5.png";
import logo6 from "../img/logos/logo6.png";
import logo7 from "../img/logos/logo7.png";
import logo8 from "../img/logos/logo8.png";

import userImg from '../img/partners/resolved.png'

export default function StyleSwitcher() {
    const [open, setOpen] = useState(false);

    const changeTheme = (file) => {
        const link = document.getElementById("theme");

        if (link) {
            link.href = file; 
        }
    };

    return (
        <div id="style-switcher" className={open ? "sm-display-none active" : "sm-display-none"}>

            <button className="switcher-setting" onClick={() => setOpen(!open)}>
                <img className="logo-img" src={userImg} alt="" />
            </button>

            <div>
                <ul className="colors">
                    <li>
                        <img src={logo1} className="style1" onClick={() => changeTheme('./Styles/style-1.css')} alt=""/>
                    </li>
                    <li>
                        <img src={logo2} className="style2" onClick={() => changeTheme('./Styles/style-2.css')} alt=""/>
                    </li>
                    <li>
                        <img src={logo3} className="style3" onClick={() => changeTheme('./Styles/style-3.css')} alt=""/>
                    </li>
                    <li>
                        <img src={logo4} className="style4" onClick={() => changeTheme('./Styles/style-4.css')} alt=""/>
                    </li>
                    <li>
                        <img src={logo5} className="style5" onClick={() => changeTheme('./Styles/style-5.css')} alt=""/>
                    </li>
                    <li>
                        <img src={logo6} className="style6" onClick={() => changeTheme('./Styles/style-6.css')} alt=""/>
                    </li>
                    <li>
                        <img src={logo7} className="style7" onClick={() => changeTheme('./Styles/style-7.css')} alt=""/>
                    </li>
                    <li>
                        <img src={logo8} className="style8" onClick={() => changeTheme('./Styles/style-8.css')} alt=""/>
                    </li>

                </ul>
            </div>
        </div>
    );
}

