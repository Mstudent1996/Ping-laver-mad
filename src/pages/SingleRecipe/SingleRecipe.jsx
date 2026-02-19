import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import styles from "./SingleRecipe.module.css";
import tips from "../../assets/tips.png";

export default function SingleRecipe() {
  const { id } = useParams();
  const [recipe, setRecipe] = useState(null);
  const [favorites, setFavorites] = useState([]);

  useEffect(() => {
    // Hent den aktuelle opskrift
    fetch("/recipes.json")
      .then((res) => res.json())
      .then((data) => {
        const selected = data.find((item) => String(item.id) === id);
        setRecipe(selected);
      });
  }, [id]);

  useEffect(() => {
    // Hent eksisterende madplan fra localStorage
    const stored = JSON.parse(localStorage.getItem("favorites")) || [];
    setFavorites(stored);
  }, []);

  const toggleFavorite = (recipe) => {
    // Læs nyeste data fra localStorage
    const stored = JSON.parse(localStorage.getItem("favorites")) || [];
    const exists = stored.find((item) => item.id === recipe.id);

    let updated;

    if (exists) {
      // Fjern fra madplan
      updated = stored.filter((item) => item.id !== recipe.id);
    } else {
      // Bevar day hvis den findes i allerede gemte opskrifter
      const recipeWithDay = favorites.find((item) => item.id === recipe.id);
      updated = [...stored, recipeWithDay || recipe];
    }

    localStorage.setItem("favorites", JSON.stringify(updated));
    setFavorites(updated);
  };

  if (!recipe) return <p>Loading...</p>;

  const isFavorite = favorites.some((fav) => fav.id === recipe.id);

  return (
    <div className={styles.recipeContainer}>
      <h1>{recipe.title}</h1>
      <img src={recipe.image} alt={recipe.title} className={styles.recipeImg} />
      <button
        onClick={() => toggleFavorite(recipe)}
        aria-label={isFavorite ? "Remove from favorites" : "Add to favorites"}
        className={styles.button}
      >
        {isFavorite ? "Fjern fra madplan" : "Tilføj til madplan"}
      </button>
      <div className={styles.info}>
        <p>
          Type:{" "}
          {Array.isArray(recipe.type) ? recipe.type.join(", ") : recipe.type}
        </p>
        <p>Tid: {recipe.time}</p>
        <p>Serveringer: {recipe.servings}</p>
      </div>
      <div className={styles.tipContainer}>
        <img src={tips} alt="tips logo" className={styles.tipsLogo} />
        <p>Tip: {recipe.tip}</p>
      </div>
      <div className={styles.infoContainer}>
        <div className={styles.ingredientsContainer}>
          <h2 className={styles.infoHeading}>Ingredienser</h2>
          <ul>
            {recipe.ingredients.map((item, index) => (
              <li key={index}>{item}</li>
            ))}
          </ul>
        </div>
        <div className={styles.instructionsContainer}>
          <h2 className={styles.infoHeading}>Fremgangsmåde</h2>
          <ul>
            {recipe.instructions.map((item, index) => (
              <li key={index}>{item}</li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
