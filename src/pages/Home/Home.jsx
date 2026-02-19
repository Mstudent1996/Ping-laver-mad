import { useEffect, useState } from "react";
import styles from "./Home.module.css";
import { Link } from "react-router-dom";
import hero from "../../assets/hero.png";
import cta from "../../assets/cta.png"

export default function Home() {
  const [recipes, setRecipes] = useState([]);
  const [types, setTypes] = useState([]);
  const [favorites, setFavorites] = useState(() => {
    const stored = localStorage.getItem("favorites");
    return stored ? JSON.parse(stored) : [];
  });
  

  const typeData = [
    { title: "Aftensmad", className: "aftensmad" },
    { title: "Frokost", className: "frokost" },
    { title: "Dessert", className: "dessert" },
    { title: "Glutenfri", className: "glutenfri" },
    { title: "Hurtigt", className: "hurtigt" },
    { title: "Italiensk", className: "italiensk" },
    { title: "Sommermad", className: "sommermad" },
    { title: "Sundt", className: "sundt" },
    { title: "Tilbehør", className: "tilbehør" },
    { title: "Vegetarisk", className: "vegetarisk" },
    { title: "Vegansk", className: "vegansk" },
  ];
  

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
        const shuffled = data.sort(() => 0.5 - Math.random());
        setRecipes(shuffled.slice(0, 4));

        const allTypes = new Set();
        data.forEach((recipe) => {
          if (Array.isArray(recipe.type)) {
            recipe.type.forEach((t) => allTypes.add(t));
          } else if (typeof recipe.type === "string") {
            allTypes.add(recipe.type);
          }
        });
        setTypes([...allTypes]);
      });
  }, []);

  return (
    <div>
      <div className={styles.heroSection}>
        <img
          src="https://images.unsplash.com/photo-1512621776951-a57141f2eefd?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
          alt="hero"
          className={styles.heroImg}
        />
        <div className={styles.heroContent}>
          <h1 className={styles.heroHeading}>Velkommen til Ping Laver Mad</h1>
          <img src={hero} alt="hero logo" className={styles.heroLogo} />
          <div className={styles.infoContainer}>
            <p className={styles.infoText}>Jeg hedder Ping. Jeg er med som din sous chef</p>
          </div>
        </div>
      </div>

      <div className={styles.featuredContainer}>
        <h2>Fremhævet opskrifter</h2>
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
                <p>
                  {Array.isArray(recipe.type)
                    ? recipe.type.join(", ")
                    : recipe.type}
                </p>
                <p>{recipe.time}</p>
                <div className={styles.buttonContainer}>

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
                  </div>
              </li>
            );
          })}
        </ul>
      </div>

      <div className={styles.recipeType}>
        <h2>Opskriftstyper</h2>
        <div className={styles.typeContainer}>
          {typeData.map(({ title, className }) => (
            <Link
              key={title}
              to={`/recipes/type/${title}`}
              className={`${styles.types} ${styles[className] ?? ""}`}
            >
              <div className={styles.typesText}>{title}</div>
            </Link>
          ))}
        </div>
      </div>

    <div className={styles.ctaContainer}>
      <img src={cta} alt="call to action" className={styles.ctaIcon} />
      <h3 className={styles.ctaHeading}>Find alle Pings skønne opskrifter her</h3>
      <Link to="/recipes" className={styles.ctaButton}>Spild ingen tid!</Link>
    </div>
    </div>
  );
}
