import { collection, getDocs, doc, getDoc, addDoc, updateDoc, deleteDoc, query, where } from "firebase/firestore";
import { db } from '../data/data.js'; 

export const obtenerProductos = async () => {
    try {
        const querySnapshot = await getDocs(collection(db, "products"));
        return querySnapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
    } catch (error) {
        console.error("Error al obtener productos:", error);
        throw error;
    }
};

export const obtenerPorId = async (idDocumento) => {
    try {
        const docRef = doc(db, "products", idDocumento);
        const docSnap = await getDoc(docRef);
        if (docSnap.exists()) {
            return { id: docSnap.id, ...docSnap.data() };
        } else {
            return null;;
        }
    } catch (error) {
        console.error(`Error al obtener producto por ID ${idDocumento}:`, error);
        throw error;
    }
};

export const buscarPorConsulta = async  (valor) => {
    try {
        const q = query(collection(db, "products"), where("category", "==", valor));
        const querySnapshot = await getDocs(q);
        return querySnapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
    } catch (error) {
        console.error(`Error al buscar productos por consulta:`, error);
        throw error;
    }
};

export const crearProducto = async (nuevoProducto) => {
    try {
        const docRef = await addDoc(collection(db, "products"), nuevoProducto);
        return { id: docRef.id, ...nuevoProducto };
    } catch (error) {
        console.error("Error al crear producto:", error);
        throw error;
    }
};

export const eliminarProducto = async (idDocumento) => {
    try {
        const docRef = doc(db, "products", idDocumento);
        await deleteDoc(docRef);
        return true;
    } catch (error) {
        console.error(`Error al eliminar producto con ID ${idDocumento}:`, error);
        throw error;
    }
};
