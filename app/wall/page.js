"use client";
import { useAuth } from "@/context/AuthContext";
import { useRouter } from "next/navigation";
import { useEffect,useState } from "react";
import { collection,getDocs } from "firebase/firestore";
import { db } from "@/firebase/firebaseConfig";
import RecipeCard from "@/components/RecipeCard";
import { NavBar } from "@/components/navBar";

export default function WallPage() {
  const { user, loading } = useAuth();
  const router = useRouter();
  const [ recipes, SetRecipes] = useState([]);

  useEffect(() => {
    if (!loading && !user) {
      router.push("../");
    }
  }, [loading, user, router]);

  useEffect(() => {
    const fetchShapes = async () => {
    try { 
      const querySnapshot = await getDocs(collection(db, "recipes"));
        const data = querySnapshot.docs.map((doc) => ({
          ...doc.data(), // Extrae todos los datos del documento
          id: doc.id, // Agrega el id del documento
        }));      SetRecipes(data);
      console.log(data)
      } catch (error) {

        console.error("Error al obtener las imágenes flotantes:", error);

      }
    };

    fetchShapes();
  }, []);


  if (loading) return <p>Cargando...</p>;
  if (!user) return null;

  return (
    <main>
      <NavBar></NavBar>
      <div style={{ display: "grid", margin: "20px 20px 20px", gridTemplateColumns: "repeat(auto-fill, minmax(250px, 1fr))", gap: "1rem" }}>
        {recipes.length > 0 ? (
          recipes.map((recipe) => {
            return <RecipeCard key={recipe.id} receta={recipe} />;
          })
        ) : (
          <p>No hay recetas disponibles</p>
        )}
      </div>
    </main>
  );

}
