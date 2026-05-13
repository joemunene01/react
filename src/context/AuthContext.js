import { createContext, useContext, useEffect, useState } from "react";
import { 
  onAuthStateChanged, 
  sendEmailVerification, 
  signOut, 
  GoogleAuthProvider,
  linkWithPopup
} from "firebase/auth";

import { auth } from "../config/firebase";
import { useNavigate } from "react-router-dom";
import { useToast } from "./ToastProvider";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  const navigate = useNavigate();
  const { showToast } = useToast();

  // 🔥 Listen to Firebase auth
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (firebaseUser) => {
      setUser(firebaseUser || null);
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  // 🔥 Auto redirect on logout
  useEffect(() => {
    if (loading) return;

    if (!user) {
      navigate("/");
    }
  }, [user, loading, navigate]);


  const cleanMessageError = (msg) => {
    return msg.replace(/^Firebase:\s*Error\s*/i, "");
  };


  const sendVerification = async (user) => {
    try {
      await sendEmailVerification(user);
      showToast(<>Verification email sent. ✅ <br /> </>, "success");
    } catch (error) {
      showToast(<>{cleanMessageError(error.message)}</>, "warning");
    }
  };


  const linkWithGoogle = async () => {
    try {
      const user = auth.currentUser;
      const provider = new GoogleAuthProvider();
      await linkWithPopup(user, provider);

      showToast("Email linked successfully", "success");
    } catch (error) {
      if (error.code === "auth/provider-already-linked") {
        showToast("Google already linked", "info");
      } else if (error.code === "auth/credential-already-in-use") {
        showToast("Account is already in use", "warning");
      } else if (error.code === "auth/popup-closed-by-user") {
        showToast("Popup closed", "info");
      } else {
        showToast(<>{cleanMessageError(error.message)}</>, "warning");
      }
    }
  };


  const logout = async () => {
    try {
      await new Promise((resolve) => setTimeout(resolve, 1000));

      await signOut(auth);

      setUser(null); 
      navigate("/");
    } catch (error) {
      showToast(<>{cleanMessageError(error.message)}</>, "warning");
    } 
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: !!user,
        loading, 
        sendVerification,
        logout,
        linkWithGoogle
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

// 🔥 custom hook
export const useAuth = () => useContext(AuthContext);