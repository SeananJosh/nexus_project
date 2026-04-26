import { collection, addDoc } from "firebase/firestore";
import { db } from "./firebase.config";

export const sendSOS = async (data) => {
  try {
    await addDoc(collection(db, "incidents"), {
      ...data,
      status: "pending",
      timestamp: new Date()
    });

    alert("🚨 SOS Sent Successfully");
  } catch (err) {
    console.error(err);
    alert("Error sending SOS");
  }
};