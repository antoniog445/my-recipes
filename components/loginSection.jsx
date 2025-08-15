"use client"
import React, { useState,useEffect } from "react";
import styles from "../app/styles/login.module.css"
import { Shapes } from "./shapes";
import { LogoPerfil } from "./logoPerfil";
import { collection,getDocs,addDoc,getDoc,doc,setDoc } from "firebase/firestore";
import { db } from "@/firebase/firebaseConfig";
import { createUserWithEmailAndPassword, signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "@/firebase/firebaseConfig";
import { useRouter } from "next/navigation";

export const LoginSection = () =>{
  const router = useRouter();

  const [email,Setemail] = useState("");
  const [password, Setpassword] = useState("");
  const [valPassword, SetvalPassword] = useState(""); 
  const [formType,SetformType] = useState("login")
  const [name,SetName] = useState("");
  const [errorMessage,SetErrorMessage] = useState("");

const handleLogin = async (e) => {
  e.preventDefault();
  try {
    const userCredential = await signInWithEmailAndPassword(auth, email, password);
    const uid = userCredential.user.uid;
    const userDoc = await getDoc(doc(db, "Users", uid));

    if (userDoc.exists()) {
      console.log("Login exitoso:", userDoc.data());
      router.push("/wall");
    } else {
      SetErrorMessage("El usuario no se cuentra registrado");
    }
    
  } catch (error) {
    console.error;
    if (error.code === "auth/invalid-credential") {
      SetErrorMessage("Contraseña inválida");
    } 
    else {
      console.error("Error al iniciar sesión:", error.message);
    }
  }
};

  const handleRegister = async (e) =>{
    e.preventDefault();
      try {
        if(valPassword !== password){
          SetErrorMessage("Las contraseñas no coinciden");
          return;
        }else{
          const userCredential = await createUserWithEmailAndPassword(auth, email, password);
          const uid = userCredential.user.uid;
          await setDoc(doc(db, "Users", uid), {
            name: name,
            email: email,
            role: "user",
            createdAt: new Date(),
          });

        }
      } catch (error) {
      console.error("Error al registrar usuario:", error.message);
      SetErrorMessage("Error al registrar: " + error.message);
    }
  } 

  return (  <div  id="login"  className="relative w-full h-screen overflow-hidden">
      <div className="relative">
      <Shapes />
      </div>
      <div className={styles.login + " h-screen flex items-center justify-center"}>
        <div className={formType==="login" ? styles.containerLogin: styles.containerRegister}>
        <form onSubmit={formType === "login" ? handleLogin : handleRegister}>
          {formType === "login" ? (
            <>
              <div className="w-full flex justify-center">
                <LogoPerfil />
              </div>
              <h2 className={styles.formTitle}>Bienvenido</h2>
            </>
          ) : (
            <h2 className={styles.formTitle}>Registrate</h2>
          )}
        {formType === "login" ? (
          <>
            <div className={styles.inputBox}>
              <input  type="email" placeholder= "Email adress" value={email} onChange={(e) => Setemail(e.target.value)} required> 
              </input>
            </div>
            <div className={styles.inputBox}>
              <input  type="password" placeholder= "Password"  value={password} onChange={(e) => Setpassword(e.target.value)} required>
              </input>
            </div>
            <div className={styles.rememberButton}>
              <label><input type="checkbox" ></input>Remember me</label>
              <p>forgot password?</p>
            </div>
            <button type="submit" className={styles.submitButton}>Login</button>
            <div className="register-button">
              <p>Don't have an account? <span className={styles.spanButton} onClick={() => {SetformType(formType === "login" ? "register" : "login");  Setpassword(""); Setemail("");}}>Register</span></p>
            </div>
          </>
          )
          : <>
            <div className={styles.inputBox}>
              <input  type="text" placeholder= "Your name" value={name} onChange={(e) => SetName(e.target.value)} required> 
              </input>
            </div>
            <div className={styles.inputBox}>
              <input  type="email" placeholder= "Email adress" value={email} onChange={(e) => Setemail(e.target.value)} required> 
              </input>
            </div>
            <div className={styles.inputBox}>
              <input  type="password" placeholder= "Password"  value={password} onChange={(e) => Setpassword(e.target.value)} required>
              </input>
            </div>
            <div className={styles.inputBox}>
              <input  type="password" placeholder= "Confirm Password"  value={valPassword} onChange={(e) => SetvalPassword(e.target.value)} required>
              </input>
            </div>
            <button type="submit" className={styles.submitButton}>Register</button>
            <div className="register-button">
              <p>Already have an account? <span className={styles.spanButton} onClick={() => {SetformType(formType === "login" ? "register" : "login"); Setpassword(""); Setemail("");} }>Log in Here</span></p>
            </div>
          </>
        }
        {errorMessage && <p className="text-red-500">{errorMessage}</p>}
        </form>
        </div>
      </div>
      </div>);
}