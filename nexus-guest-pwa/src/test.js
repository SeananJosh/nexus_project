import { collection, addDoc } from "firebase/firestore";
import { db } from "./firebase.config";

export const testFirebase = async () => {
  try {
    console.log("Trying to write...");
    
    await addDoc(collection(db, "test"), {
      message: "Connected 🚀",
      time: new Date()
    });

    console.log("SUCCESS ✅");
  } catch (err) {
    console.error("ERROR ❌", err);
  }
};