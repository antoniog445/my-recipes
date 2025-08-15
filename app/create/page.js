"use client"
import React, { use, useState } from "react";
import { storage, db } from "@/firebase/firebaseConfig";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import { NavBar } from "@/components/navBar";
import ImagePreviewer from "@/components/imagePreviewer";
import { Linefont } from "next/font/google";
import { ref, uploadBytes, getDownloadURL } from "firebase/storage";

export default function CrearReceta() {

  const [titulo, setTitulo] = useState("");
  const [descripcion, setDescripcion] = useState("");
  const [dificultad, setDificultad] = useState("Fácil");
  const [tiempo, setTiempo] = useState("");
  const [utensilios, setUtensilios] = useState([""]);
  const [ingredientes, setIngredientes] = useState([""]);
  const [pasos, setPasos] = useState([""]);
  const [file,setFile] = useState(null);
  const [fileUrl, setFileUrl] = useState("");
  const [loading,setLoading] = useState(false);

  const handleChangeArray = (setter, index, value) => {
    setter(prev => {
      const arr = [...prev];
      arr[index] = value;
      return arr;
    });
  };

  const handleAddField = (setter) => setter(prev => [...prev, ""]);
  const handleRemoveField = (setter, index) =>
    setter(prev => prev.filter((_, i) => i !== index));

  const handleSubmit = async (e) => {
    e.preventDefault();
    if(!file){
      alert("Porfavor Selecciona una imagen para tu receta")
      return;
    }
    try {
        console.log(file.name)
        const storageRef = ref(storage, `recetas/${Date.now()}-${file.name}`);
        await uploadBytes(storageRef, file);
        const downloadURL = await getDownloadURL(storageRef);
        setFileUrl(downloadURL);
        
        await addDoc(collection(db, "recipes"), {
          imagenUrl: downloadURL,
          titulo,
          descripcion,
          dificultad,
          tiempo: Number(tiempo),
          utensilios: utensilios.filter(u => u.trim() !== ""),
          ingredientes: ingredientes.filter(i => i.trim() !== ""),
          pasos: pasos.filter(p => p.trim() !== ""),
          caracter: "public",
          creadoEn: serverTimestamp()

        });

        setTitulo("");
        setDescripcion("");
        setTiempo("");
        setUtensilios([""]);
        setIngredientes([""]);
        setPasos([""]);
        setFile(null);
        
      } catch (error) {

        console.error("Error al guardar receta:", error);
      
      }
  };

  return (
    <>
    <NavBar></NavBar>
    <main className="flex flex-col">
    <h2 className="text-xl pl-[35px] pt-2 pb-2 bg-indigo-100 color-white">¿Que nueva creación tienes para hoy?</h2>
    <form onSubmit={handleSubmit} className="h-screen w-full p-4 flex flex wrap mx-auto">
      <section className="w-1/3 pt-2 pr-4 pl-4 flex flex-col gap-[20px]">
      <ImagePreviewer multiple maxSizeMB={8} onFileSelect={setFile}/>
      <input
        type="text"
        placeholder="Título"
        value={titulo}
        onChange={(e) => setTitulo(e.target.value)}
        className="w-full border p-2 mb-2 rounded"
        required
      />

      <textarea
        placeholder="Descripción"
        value={descripcion}
        onChange={(e) => setDescripcion(e.target.value)}
        className="w-full border p-2 mb-2 rounded rows-5"
        required
        rows={5}
      />
      </section>
      <section className="w-1/3 pt-2 flex flex-col gap-[5px] pr-4 pl-4">
      <h3 className="font-bold">Dificultad</h3>
      <select
        value={dificultad}
        onChange={(e) => setDificultad(e.target.value)}
        className="w-full border p-2 mb-2 rounded"
      >
        <option>Basico</option>
        <option>Princiante</option>
        <option>Medio</option>
        <option>Avanzado</option>

      </select>

      <h3 className="font-bold">Tiempo estimado</h3>
      <input
        type="number"
        placeholder="Tiempo estimado (min)"
        value={tiempo}
        onChange={(e) => setTiempo(e.target.value)}
        className="w-full border p-2 mb-4 rounded"
        required
      />
      <h3 className="font-bold">Utensilios</h3>
      <div className="max-h-[200px] overflow-y-auto border border-gray-300 p-4">
        {utensilios.map((u, i) => (
          <div key={i} className="flex mb-2">
            <input
              type="text"
              value={u}
              onChange={(e) => handleChangeArray(setUtensilios, i, e.target.value)}
              className="flex-1 border p-2 rounded"
            />
            <button type="button" onClick={() => handleRemoveField(setUtensilios, i)} className="ml-2 text-red-500">X</button>
          </div>
        ))}
        <button type="button" onClick={() => handleAddField(setUtensilios)} className="text-blue-500">+ Añadir utensilio</button>
      </div>
      <h3 className="font-bold">Ingredientes</h3>
      <div className="max-h-[200px] overflow-y-auto border border-gray-300 p-4">
        {ingredientes.map((ing, i) => (
          <div key={i} className="flex mb-2">
            <input
              type="text"
              value={ing}
              onChange={(e) => handleChangeArray(setIngredientes, i, e.target.value)}
              className="flex-1 border p-2 rounded"
            />
            <button type="button" onClick={() => handleRemoveField(setIngredientes, i)} className="ml-2 text-red-500">X</button>
          </div>
        ))}
        <button type="button" onClick={() => handleAddField(setIngredientes)} className="text-blue-500">+ Añadir ingrediente</button>
      </div>
      </section>
      <section className="w-1/3 pt-2 pr-4 pl-4">
      <div className="mb-4">
        <h3 className="font-bold">Pasos</h3>
        {pasos.map((p, i) => (
          <div key={i} className="flex mb-2">
            <input
              type="text"
              placeholder={`Paso ${i + 1}`}
              value={p}
              onChange={(e) => handleChangeArray(setPasos, i, e.target.value)}
              className="flex-1 border p-2 rounded"
            />
            <button type="button" onClick={() => handleRemoveField(setPasos, i)} className="ml-2 text-red-500">X</button>
          </div>
        ))}
        <button type="button" onClick={() => handleAddField(setPasos)} className="text-blue-500">+ Añadir paso</button>
      </div>
      <button
        type="submit"
        className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600"
      >
        Guardar receta
      </button>
      </section>
    </form>
    </main>
    </>
  );
}
