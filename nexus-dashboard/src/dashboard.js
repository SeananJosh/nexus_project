import { collection, onSnapshot } from "firebase/firestore";
import { db } from "./firebase.config";

export const listenToIncidents = (callback) => {
  return onSnapshot(collection(db, "incidents"), (snapshot) => {
    const data = snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }));
    callback(data);
  });
};