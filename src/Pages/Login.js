import React, { useState, useEffect, useRef } from "react";
import { auth, db, googleProvider } from "../config/firebase";
import { useNavigate } from "react-router-dom";

import { 
    getAuth,
    signInAnonymously, 
    signInWithPopup,
    OAuthProvider,
    sendSignInLinkToEmail,
    GoogleAuthProvider,
    isSignInWithEmailLink,
    signInWithEmailLink,
    createUserWithEmailAndPassword,
    signInWithEmailAndPassword,
    RecaptchaVerifier,
    onAuthStateChanged,
    signInWithPhoneNumber
} from "firebase/auth";

import { getFirestore, doc, setDoc, getDoc, deleteDoc } from "firebase/firestore";

import { useToast } from "../context/ToastProvider";

import "../Styles/login.css";
import "../Styles/toast.css";

import phoneImg from "../img/partners/phone.png";
import mailingImg from "../img/partners/mail.png";

import Headline from "../Components/Headline";
import ParticlesCanvas from "../Components/Particles";
import ClientCarousel from "../Components/ClientCarousel";

export default function Login() {
    const [input, setInput] = useState("");
    const [inputType, setInputType] = useState("email");
    const [confirmObj, setConfirmObj] = useState(null);

    const navigate = useNavigate();
    const { showToast } = useToast();

    const signUpRef = useRef(null);
    const loginFooter = useRef(null);
    const mailFieldRef = useRef(null);

    const column1Ref = useRef(null);
    const column2Ref = useRef(null);
    const column3Ref = useRef(null);

    const [fallbackPasswordMode, setFallbackPasswordMode] = useState(false);
    const [emailForPassword, setEmailForPassword] = useState("");


    const handleFocus = () => {
        mailFieldRef.current.focus();

        loginFooter.current.classList.add('no-opacity');
        column1Ref.current.classList.add('low-opacity');
        column2Ref.current.classList.add('low-opacity');
        column3Ref.current.classList.add('low-opacity');
    };

    const setupRecaptcha = () => {
        if (!window.recaptchaVerifier) {
            window.recaptchaVerifier = new RecaptchaVerifier(
                auth, "recaptcha-container", { size: "invisible" }
            );
        }
    };

    const handlePhone = async () => {
        mailFieldRef.current.placeholder = 'Enter Phone Number';
        setInputType('tel');
        setInput('');
    }

    const handleEmail = async () => {
        mailFieldRef.current.placeholder = 'Enter Your Email...';
        setInputType('email');
        setInput('');
    }

    const cleanFirebaseError = (msg) => {
        return msg.replace(/^Firebase:\s*Error\s*/i, "");
    };


    const loginFunction = async (e) => {
        e.preventDefault();

        // 👇 hide keyboard
        document.activeElement.blur();

        try {
            if (input.includes('@') && !fallbackPasswordMode) {
                if (input.includes("@gmail")) {
                    const provider = new GoogleAuthProvider();
                    await signInWithPopup(auth, provider);
                } else if (input.includes("@yahoo")) {
                    const provider = new OAuthProvider("yahoo.com");
                    provider.addScope("email");
                    await signInWithPopup(auth, provider);
                } else {
                    try {
                        await sendLink(input);
                    } catch (error) {
                        setFallbackPasswordMode(true);
                        setEmailForPassword(input);
                        setInputType("password");
                        setInput("");

                        mailFieldRef.current.placeholder = "Enter a Password...";
                        showToast(<>Enter a code password. ✅  <br /></>, "success");
                        // 👇 hide keyboard
                        document.activeElement.blur();
                    }
                }
            } else if (fallbackPasswordMode && input) {
                try {
                    await createUserWithEmailAndPassword(auth, emailForPassword, input);
                } catch (error) {
                    if (error.code === "auth/email-already-in-use") {
                        try {
                            await signInWithEmailAndPassword(auth, emailForPassword, input);
                        } catch(error) {
                            showToast(<>{cleanFirebaseError(error.message)}</>, "warning");
                            // 👇 hide keyboard
                            document.activeElement.blur();
                        }
                    } 
                }

                setFallbackPasswordMode(false);
                setInput(""); setInputType("text");
            } else if(input.includes('+')) {
                try {
                    setupRecaptcha();
                    const confirmation = await signInWithPhoneNumber(
                        auth, input, window.recaptchaVerifier
                    );
                    setConfirmObj(confirmation);
                    setInput(""); // 🔥 clear input
                    
                    showToast("Verification code sent. ✅", "success");
                    // 👇 hide keyboard
                    document.activeElement.blur();
                    
                    mailFieldRef.current.placeholder = "Verification Code...";

                    const icon = `<i class="fas fa-comment"></i>`;
                    signUpRef.current.innerHTML = window.innerWidth > 700 ? `Verify ${icon}` : icon;
                } catch(error) {
                    showToast(<>{cleanFirebaseError(error.message)}</>, "warning");
                    // 👇 hide keyboard
                    document.activeElement.blur();
                }
            } else if (input && /^\d{6}$/.test(input)) {
                await confirmObj.confirm(input);
            } else {
                return;
            }
        } catch (error) {
            showToast(<>{cleanFirebaseError(error.message)}</>, "warning");
            // 👇 hide keyboard
            document.activeElement.blur();
        }
    };

    const sendLink = async (input) => {
        const token = crypto.randomUUID();
        await setDoc(doc(db, "emailSignInTokens", token), {
            input, createdAt: Date.now(),
        });
        const actionCodeSettings = {
            url: `${window.location.origin}/?token=${token}`,
            handleCodeInApp: true,
        };
        await sendSignInLinkToEmail(auth, input, actionCodeSettings);
        showToast(<>Check your email / spam. ✅  <br /> </>, "success");
        // 👇 hide keyboard
        document.activeElement.blur();
    };

    // Verify Email that's logged in
    useEffect(() => {
        const handleSignIn = async () => {
            const url = window.location.href;
            if (isSignInWithEmailLink(auth, url)) {
                const params = new URLSearchParams(window.location.search);
                const token = params.get("token");
                if (!token) return;
                try {
                    const docRef = doc(db, "emailSignInTokens", token);
                    const snap = await getDoc(docRef);
                    if (!snap.exists()) throw new Error("Invalid or expired link");
                    const { input } = snap.data();
                    await signInWithEmailLink(auth, input, url);
                    await deleteDoc(docRef);
                    navigate("/home");
                } catch (err) {
                    showToast(<>{cleanFirebaseError(error.message)}</>, "warning");
                    // 👇 hide keyboard
                    document.activeElement.blur();
                }
            }
        };
        handleSignIn();
    }, [auth, db, navigate]);

    useEffect(() => {
        if (window.innerWidth > 700) {
            signUpRef.current.innerHTML = `Login <i class="fas fa-check"></i>`;
        }
    }, []);

    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, (user) => {
            if (user) { navigate("/home"); }
        });
        return () => unsubscribe();
    }, [navigate]);


    return (
        <div id="body-index" className="bg-animate">
            <div className="opacity-index-dark bg-index-dark-gray">
                <ParticlesCanvas />
            </div>

            <div className="row" style={{ margin: 0, padding: 0 }}>
                <div className="col-12 center-col banner-col" ref={column1Ref}>
                    <Headline words={["DARK NET.", "BANK LOGS."]} />
                </div>
                
                {/* Phone Login */}
                <div className="col-55 center-col" ref={column2Ref}>
                    <div className="harc">
                        <a className="logins phones" onClick={() => { handleFocus(); handlePhone(); }}>
                            <div>
                                <img src={phoneImg} alt="" />
                            </div>
                            <div className="login-text">
                                <p>Phone Login</p>
                            </div>
                        </a>
                        <h4>
                            <a className="butn">Code Login</a>
                        </h4>
                    </div>
                </div>

                <div className="col-lg-1 sm-display-none"></div>

                {/* Email Login */}
                <div className="col-55 center-col" ref={column3Ref}>
                    <div className="harc">
                        <a className="logins" onClick={() => { handleFocus(); handleEmail(); }}>
                            <div> 
                                <img src={mailingImg} alt="" /> 
                            </div>
                            <div className="login-text"> 
                                <p>Email Login</p> 
                            </div>
                        </a>
                        <h4>
                            <a className="butn">Mail Login</a>
                        </h4>
                    </div>
                    <div id="blink">New</div>
                </div>

                <div className="col-lg-5 center-col">
                    <div id="login-footer" ref={loginFooter} onClick={handleFocus}>
                        <form id="the-form" onSubmit={loginFunction} className="center-col">
                            <div className="form-group">
                                <input
                                    type={inputType}
                                    className="form-control"
                                    id="loginField"
                                    ref={mailFieldRef}
                                    placeholder="Enter Email / Phone..."
                                    required
                                    value={input}
                                    onChange={(e) => setInput(e.target.value)}
                                />
                            </div>
                        </form>

                        <button className="butn" ref={signUpRef} id="toasts" onClick={loginFunction}>
                            <i className="fas fa-user-check"></i>
                        </button>

                        <div id="recaptcha-container"></div>
                    </div>
                </div>

                <div className="col-12 center-col" id="col-section">
                    <div className="section-heading"><h4 /></div>
                    {window.innerWidth > 700 && <ClientCarousel />}
                </div>
            </div>
        </div>
    );
}