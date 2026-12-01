import {
  collection,
  getDocs,
  getDoc,
  doc,
  query,
  where,
  addDoc,
  serverTimestamp,
} from "firebase/firestore";
import { db } from "./config";

export const getProducts = async () => {
  const productsRef = collection(db, "products");
  const snapshot = await getDocs(productsRef);
  return snapshot.docs.map((document) => ({
    id: document.id,
    ...document.data(),
  }));
};

export const getProductsByCategory = async (categoryId) => {
  const productsRef = collection(db, "products");
  const q = query(productsRef, where("category", "==", categoryId));
  const snapshot = await getDocs(q);
  return snapshot.docs.map((document) => ({
    id: document.id,
    ...document.data(),
  }));
};

export const getProductById = async (productId) => {
  const docRef = doc(db, "products", productId);
  const snapshot = await getDoc(docRef);

  if (!snapshot.exists()) {
    throw new Error("No se encontró el producto solicitado");
  }

  return { id: snapshot.id, ...snapshot.data() };
};

export const createOrder = async (orderData) => {
  const ordersRef = collection(db, "orders");
  const docRef = await addDoc(ordersRef, {
    ...orderData,
    createdAt: serverTimestamp(),
  });
  return docRef.id;
};