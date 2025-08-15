import React, { useEffect, useRef, useState } from "react";

export default function ImagePreviewer({
  accept = "image/*",
  maxSizeMB = 5,
  onFileSelect
}) {
  const [item, setItem] = useState(null);
  const [error, setError] = useState(null);
  const inputRef = useRef(null);

  const openPicker = () => inputRef.current?.click();

  const validateAndPreview = (file) => {
    const maxBytes = maxSizeMB * 1024 * 1024;

    if (!file.type.startsWith("image/")) {
      setError(`"${file.name}": tipo no permitido.`);
      return;
    }
    if (file.size > maxBytes) {
      setError(`"${file.name}": excede ${maxSizeMB} MB.`);
      return;
    }

    setError(null);

    // Crear preview y guardar archivo
    const newItem = { file, url: URL.createObjectURL(file) };
    setItem(newItem);
    onFileSelect?.(file);
    
  };

  const onInputChange = (e) => {
    const file = e.target.files[0];
    if (file) validateAndPreview(file);
    e.target.value = ""; // Limpia para permitir la misma imagen otra vez
  };

  const onDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    const file = e.dataTransfer.files[0];
    if (file) validateAndPreview(file);
  };

  const removeImage = () => {
    if (item?.url) URL.revokeObjectURL(item.url);
    setItem(null);
    onFileSelect?.(null); // Avisar al padre que se quitó
  };

  // Limpieza al desmontar
  useEffect(() => {
    return () => {
      if (item?.url) URL.revokeObjectURL(item.url);
    };
  }, [item]);

  return (
    <div className="w-full max-w-md mx-auto space-y-4">
      {!item ? (
        // ----------- Vista de arrastra y suelta -----------
        <div
          role="button"
          tabIndex={0}
          onClick={openPicker}
          onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && openPicker()}
          onDrop={onDrop}
          onDragOver={(e) => e.preventDefault()}
          className="flex flex-col items-center justify-center gap-2 h-[300px] rounded-2xl border border-dashed border-gray-300 hover:border-gray-400 cursor-pointer"
        >
          <span className="text-sm">Arrastra y suelta aquí</span>
          <span className="text-xs text-gray-500">o haz clic para elegir</span>
          <input
            ref={inputRef}
            type="file"
            accept={accept}
            onChange={onInputChange}
            className="hidden"
          />
        </div>
      ) : (
        // ----------- Vista de imagen cargada -----------
        <div className="relative w-full max-w-md">
          <img
            src={item.url}
            alt={item.file?.name}
            className="w-full h-[300px] object-cover rounded-2xl border"
          />
          <button
            type="button"
            onClick={removeImage}
            className="absolute top-2 right-2 px-2 py-1 text-xs rounded-full bg-white/90 shadow hover:bg-red-500 hover:text-white transition"
          >
            Quitar
          </button>
        </div>
      )}

      {error && (
        <div className="text-sm text-red-600 bg-red-50 p-3 rounded-xl">
          {error}
        </div>
      )}
    </div>
  );
}

