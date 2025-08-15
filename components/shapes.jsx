"use client"
import {React, useState, useEffect} from "react";
import styles from "../app/styles/shapes.module.css"; 
import { collection,getDocs } from "firebase/firestore";
import { db } from "@/firebase/firebaseConfig";

const columns = [
  { left: "15%", delays: [0, 11]},
  { left: "35%", delays: [1, 13]},
  { left: "55%", delays: [0, 10]},
  { left: "75%", delays: [3, 15]},
];

export const Shapes = () => {

  const [shapes, setShapes] = useState([]);
  const [randomShapes, setRandomShapes] = useState([]);

  useEffect(() => {
    const fetchShapes = async () => {
      try {
        
        const querySnapshot = await getDocs(collection(db, "RecipesFront"));
        const data = querySnapshot.docs.map((doc) => doc.data());
        setShapes(data);
        const shuffled = [...data].sort(() => 0.5 - Math.random());
        const selected = shuffled.slice(0, 8);
        setRandomShapes(selected);

      } catch (error) {

        console.error("Error al obtener las imágenes flotantes:", error);

      }
    };

    fetchShapes();
  }, []);

  return (
    <>
      {columns.map((col, i) =>
        col.delays.map((delay, j) => {
          const shapeIndex = i * 2 + j;
          const shape = randomShapes[shapeIndex];

          return (
            <div
              key={`shape-${i}-${j}`}
              className={styles.floatingShape}
              style={{
                left: col.left,
                animationDelay: `${delay}s`,
                width: "150px",
                height: "200px",
                borderRadius: "5px",
                backgroundImage: `url(${shape?.imagenUrl || "https://img.freepik.com/vector-premium/icono-marco-fotos-foto-vacia-blanco-vector-sobre-fondo-transparente-aislado-eps-10_399089-1290.jpg"})`,
                backgroundSize: "cover",
                backgroundPosition: "center",
              }}
            />
          );
        })
      )}
    </>
  );
}
