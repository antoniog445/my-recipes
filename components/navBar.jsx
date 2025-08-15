"use client";
import styles from "../app/styles/navbar.module.css";
import React, { useState, useEffect } from "react";
import { onAuthStateChanged, signOut } from "firebase/auth";
import { doc, getDoc } from "firebase/firestore";
import { auth, db } from "@/firebase/firebaseConfig";
import { useRouter } from "next/navigation";

export const NavBar = () => {
  const [user, setUser] = useState(null);
  const [name, setName] = useState("");
  const router = useRouter();

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      if (currentUser) {
        setUser(currentUser);
        const userDoc = await getDoc(doc(db, "Users", currentUser.uid));
        if (userDoc.exists()) {
          setName(userDoc.data().name || "");
        }
      } else {
        setUser(null);
        setName("");
      }
    });

    return () => unsubscribe();
  }, []);

  const handleLogout = async () => {
    await signOut(auth);
    router.push("/"); // Redirige al inicio
  };

  return (
    <nav className={styles.navBar}>
      <img
        className={styles.logo}
        alt="logo"
        src="/logotipo.png"
      />

      <div className={styles.navLinks}>
        {user ? (
          <>
            <span>Hola, {name || "Usuario"}</span>
            <ul className="flex gap-[20px]">
              <li onClick={() => router.push("/wall")}>The pot</li>
              <li onClick={() => router.push("/mypot")}>Mis recetas</li>
              <li onClick={() => router.push("/create")}>Crea!</li>
            </ul>
            <div className="flex items-center gap-4">
              <button onClick={handleLogout}>Cerrar Sesión</button>
            </div>
          </>
        ) : (
          <>
            <ul className="flex gap-[20px]">
              <li
                onClick={() =>
                  document
                    .getElementById("about")
                    .scrollIntoView({ behavior: "smooth" })
                }
              >
                Aprende Cocinando
              </li>
              <li
                onClick={() =>
                  document
                    .getElementById("techs")
                    .scrollIntoView({ behavior: "smooth" })
                }
              >
                Conoce más sobre nosotros!
              </li>
            </ul>
            <a>
              <button
                onClick={() =>
                  document
                    .getElementById("login")
                    .scrollIntoView({ behavior: "smooth" })
                }
              >
                Iniciar Sesión
              </button>
            </a>
          </>
        )}
      </div>
    </nav>
  );
};
