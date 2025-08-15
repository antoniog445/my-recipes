"use client";
import { useAuth } from "@/context/AuthContext";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { collection, getDocs, query, where } from "firebase/firestore";
import { db } from "@/firebase/firebaseConfig";
import RecipeCard from "@/components/RecipeCard";
import { NavBar } from "@/components/navBar";

export default function WallPage() {
  const { user, loading } = useAuth();
  const router = useRouter();
  const [recipes, setRecipes] = useState([]);

  // Redirige si el usuario no está autenticado
  useEffect(() => {
    if (!loading && !user) {
      router.push("../");
    }
  }, [loading, user, router]);

  // Obtiene las recetas a las que el usuario le ha dado "me gusta"
  useEffect(() => {
    const fetchLikedRecipes = async () => {
      if (!user) return; // No intenta obtener datos si no hay usuario

      try {
        // 1. Obtener los IDs de las recetas que el usuario le ha dado "me gusta"
        const likesRef = collection(db, "likes");
        const likesQuery = query(likesRef, where("userId", "==", user.uid));
        const likesSnapshot = await getDocs(likesQuery);

        if (likesSnapshot.empty) {
          setRecipes([]); // No hay likes, por lo que no hay recetas
          return;
        }

        const likedRecipeIds = likesSnapshot.docs.map((doc) => doc.data().recipeId);

        // 2. Obtener los datos de las recetas usando los IDs
        const recipesRef = collection(db, "recipes");
        const recipesQuery = query(recipesRef, where("__name__", "in", likedRecipeIds));
        const recipesSnapshot = await getDocs(recipesQuery);

        const recipesData = recipesSnapshot.docs.map((doc) => ({
          ...doc.data(),
          id: doc.id,
        }));
        
        setRecipes(recipesData);
        console.log(recipesData);
      } catch (error) {
        console.error("Error al obtener las recetas con 'me gusta':", error);
      }
    };

    fetchLikedRecipes();
  }, [user]); // Dependencia en 'user' para que se ejecute cuando el estado de autenticación cambia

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
          <p>No hay recetas guardadas</p>
        )}
      </div>
    </main>
  );
}