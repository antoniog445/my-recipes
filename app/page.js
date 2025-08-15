"use client"
import React from "react";
import { LoginSection } from "@/components/loginSection";
import { AboutSection } from "@/components/aboutSection";
import { TechsSection } from "@/components/techsSection";
import { useAuth } from "@/context/AuthContext";
import { useRouter } from "next/navigation";
import { NavBar } from "@/components/navBar";
import { useEffect } from "react";
import { getAuth, onAuthStateChanged } from "firebase/auth";


export default function Login (){
  const router = useRouter();
  const auth = getAuth();
  
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (user) {
        // Si ya está logueado, lo mandamos al dashboard
        router.replace("/wall");
      }
    });

    return () => unsubscribe();
  }, [auth, router]);



  return(
    
    <main>
      <NavBar></NavBar>
      <LoginSection></LoginSection>
      <AboutSection></AboutSection>
      <TechsSection></TechsSection>
    </main>
  );

}