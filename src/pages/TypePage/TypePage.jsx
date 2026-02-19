import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import styles from './TypePage.module.css'
import { Link } from 'react-router-dom'

export default function TypePage() {
  const { type } = useParams();
  const [recipes, setRecipes] = useState([]);
  const [favorites, setFavorites] = useState([]);

  useEffect(() => {
    localStorage.setItem("favorites", JSON.stringify(favorites));
  }, [favorites]);

  const toggleFavorite = (recipe) => {
    setFavorites((prev) => {
      const exists = prev.find((item) => item.id === recipe.id);
      if (exists) {
        return prev.filter((item) => item.id !== recipe.id);
      } else {
        return [...prev, recipe];
      }
    });
  };

  useEffect(() => {
    fetch("/recipes.json")
      .then((res) => res.json())
      .then((data) => {
        const filtered = data.filter((recipe) =>
          Array.isArray(recipe.type)
            ? recipe.type.includes(type)
            : recipe.type === type
        );
        setRecipes(filtered);
      });
  }, [type]);

  return (
    <div>
      <h1>Opskrifter af typen: {type}</h1>
          <div className={styles.recipeContainer}>
            <ul className={styles.recipeList}>
              {recipes.map((recipe) => {
                const isFavorite = favorites.some((fav) => fav.id === recipe.id);

          return (
            <li key={recipe.id} className={styles.recipeCard}>
              <img
                src={recipe.image}
                alt={recipe.title}
                className={styles.recipeImg}
              />
              <h3>{recipe.title}</h3>
              <p>{recipe.time}</p>
              <Link to={`/recipes/${recipe.id}`}>
                <button className={styles.button}>Se opskrift</button>
              </Link>
              <button
                onClick={() => toggleFavorite(recipe)}
                aria-label={
                  isFavorite ? "Remove from favorites" : "Add to favorites"
                }
                className={styles.button}
              >
                {isFavorite ? "Fjern fra madplan" : "Tilføj til madplan"}
              </button>
            </li>
          );
        })}
      </ul>
    </div>
    </div>
  );
}
