
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { createUserWithEmailAndPassword, getAuth, signInWithEmailAndPassword, signOut } from "firebase/auth/cordova";
import { addDoc, collection, getFirestore } from "firebase/firestore";
import { toast,  } from "react-toastify";

const firebaseConfig = {
  apiKey: "AIzaSyCBEN38zrqbL3_wUJ2pii5xC1BJ_GvaD5w",
  authDomain: "netflix-c-da7d2.firebaseapp.com",
  projectId: "netflix-c-da7d2",
  storageBucket: "netflix-c-da7d2.firebasestorage.app",
  messagingSenderId: "403435363109",
  appId: "1:403435363109:web:07a7a63d43a1123bec58cc",
  measurementId: "G-P1X20FK5SZ"
};


const app = initializeApp(firebaseConfig);
// analytics not used in this project; omit variable to avoid unused var lint errors
getAnalytics(app);
const auth = getAuth(app);
const db= getFirestore(app);


const signup = async(Name,Email,Password) => {
  try {
       const res = await createUserWithEmailAndPassword(auth, Email, Password);
       const user = res.user;
       await addDoc(collection(db, "users"), {
           uid: user.uid,
              Name: Name,
                authProvider: "local",
                Email: Email,
       })
  } catch (error) {
    console.error("Error signing up:", error);
    
    toast.error(error.code .split("/")[1].split("-").join(" ") );

  }
};
const login = async(Email,Password) => {
  try {
       await signInWithEmailAndPassword(auth, Email, Password);
  } catch (error) {
    console.error("Error signing in:", error);
   
    toast.error(error.code .split("/")[1].split("-").join(" ") );
    
  }
};

const logout=() => {
  signOut(auth);
}
export {auth,db,signup,login,logout};