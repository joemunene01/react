import { useGoogleOneTapLogin } from "@react-oauth/google";
import { GoogleAuthProvider, signInWithCredential } from "firebase/auth";
import { auth } from "./config/firebase";

export default function GoogleOneTap() {
  useGoogleOneTapLogin({
    onSuccess: async (response) => {
      try {
        const credential = GoogleAuthProvider.credential(
          response.credential
        );

        await signInWithCredential(auth, credential);

        console.log("✅ User signed in:", auth.currentUser);
      } catch (err) {
        console.log("Login error:", err);
      }
    },
    onError: () => {
      console.log("Google One Tap failed");
    },
  });

  return null;
}