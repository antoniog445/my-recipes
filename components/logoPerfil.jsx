import React from "react";

export const LogoPerfil = ({size = "main", src=""}) => {

  const logoSize = size === "main" ? "w-[80px] h-[80px]" : "w-[60px] h-[60px]";

  return (
    <img className={`flex rounded-full bg-indigo-100 border-2 ${logoSize}`}
      src="/isotipo.png"
    >
    </img>
  )
}



