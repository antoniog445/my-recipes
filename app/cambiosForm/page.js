"use client"
import ImagePreviewer from "@/components/imagePreviewer";

export default function NuevaReceta() {
  return (
    <form className="p-6 space-y-6">
      <h1 className="text-xl font-semibold">Crear receta</h1>
      <ImagePreviewer multiple maxSizeMB={8} />
      {/* otros campos: título, ingredientes, etc. */}
      <button className="px-4 py-2 rounded-xl shadow bg-black text-white">
        Guardar
      </button>
    </form>
  );
}
