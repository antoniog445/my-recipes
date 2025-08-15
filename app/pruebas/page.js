"use client"; 

import React, { useState,useEffect } from "react";
import { ref, uploadBytes, getDownloadURL } from "firebase/storage";
import { storage, db } from "@/firebase/firebaseConfig";
import { collection,addDoc } from "firebase/firestore";
import { useAuth } from "@/context/AuthContext";
import { useRouter } from "next/navigation";

export default function UploadFile() {
  const { user, loading } = useAuth();
  const router = useRouter();
  const [file, setFile] = useState(null);
  const [inputNameReceta, setInputReceta] = useState("");
  const [inputDes, setInputDes] = useState("");
  const [uploading, setUploading] = useState(false);
  const [fileUrl,setFileUrl] = useState("");
  
  useEffect(() => {
    if (!loading && !user) {
      router.push("../");
    }
  }, [loading, user, router]);

  if (loading) return <p>Cargando...</p>;
  if (!user) return null;




  const handleUpload = async () =>{

    if(!file){
      alert("Por favor selecciona un archivo");
    }
    try{
      
      setUploading(true);
      const storageRef = ref(storage, `recetas/${Date.now()}-${file.name}`);
      await uploadBytes(storageRef, file);
      const downloadURL = await getDownloadURL(storageRef);
      setFileUrl(downloadURL);
      
      await addDoc( collection(db, "RecipesFront"), {
          name: inputNameReceta,
          descripcion: inputDes,
          imagenUrl: downloadURL,
        }
      )

    alert("Receta guardada con éxito.");
    setInputReceta("");
    setInputDes("");
    setFile(null);


    }catch(error){

      console.error("Error al subir archivo:", error);
      alert("Error al subir archivo.");
    
    }finally {
      setUploading(false);
    }

  }

  const handleFileChange = (e) => {
  const selectedFile = e.target.files[0];
    setFile(selectedFile);
    console.log("Archivo seleccionado:", selectedFile);
  };

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        handleUpload();
      }}
      style={{ display: "flex", flexDirection: "column", gap: "1rem", maxWidth: 400 }}
    >      
    
    <input
        type="text"
        placeholder="Nombre de la receta"
        value={inputNameReceta}
        onChange={(e) => setInputReceta(e.target.value)}
         className = "border-[1px] border-gray-300"
      />

      <textarea
        placeholder="Descripción de la receta"
        value={inputDes}
        onChange={(e) => setInputDes(e.target.value)}
        className = "border-[1px] border-gray-300"
        rows={4}
      />
      <input type="file"
        onChange={handleFileChange}>
      </input>
      <button type="submit" disabled={uploading}>
        {uploading ? "Subiendo..." : "Subir archivo"}
      </button>
      {file && <p>Archivo: {file.name}</p>}
    </form>
  );
}
