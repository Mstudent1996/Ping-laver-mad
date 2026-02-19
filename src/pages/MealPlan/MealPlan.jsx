import React, { useEffect, useState } from "react";
import styles from "./MealPlan.module.css";

const days = [
  "Mandag",
  "Tirsdag",
  "Onsdag",
  "Torsdag",
  "Fredag",
  "Lørdag",
  "Søndag",
];

export default function MealPlan() {
  const [recipes, setRecipes] = useState([]);

  useEffect(() => {
    const stored = localStorage.getItem("favorites");
    if (stored) {
      try {
        const parsed = JSON.parse(stored);
        setRecipes(parsed);
      } catch (e) {
        console.error("Kunne ikke læse favorites fra localStorage", e);
      }
    }
  }, []);

  const onDragStart = (e, id) => {
    e.dataTransfer.setData("text/plain", String(id));
  }; // Gemmer id som tekst

  const onDrop = (e, day) => {
    e.preventDefault();
    const id = e.dataTransfer.getData("text/plain"); // Henter id som tekst

    setRecipes((prev) => {
      const updated = prev.map((recipe) =>
        String(recipe.id) === id ? { ...recipe, day } : recipe
      ); // Opdaterer opskriften med det nye "day"

      localStorage.setItem("favorites", JSON.stringify(updated));
      return updated;
    }); 
  };



  const unassignedRecipes = recipes.filter((r) => !r.day); // Filtrerer opskrifter uden "day"

  return (
    <div className={styles.container}>
      <h1 className={styles.mealPlanHeading}>Din madplan</h1>
      <p className={styles.infoText}>
        Træk dine opskrifter op i ugedagene – og tilbage igen, hvis du
        fortryder.
      </p>

      <div className={styles.grid}>
        {days.map((day) => (
          <div
            key={day}
            className={styles.dayCell}
            onDragOver={(e) => e.preventDefault()}
            onDrop={(e) => onDrop(e, day)}
          > {/* Viser dagen som overskrift */}
            <strong>{day}</strong>
            {recipes
              .filter((r) => r.day === day)
              .map((recipe) => (
                <div
                  key={recipe.id}
                  className={styles.recipeCard}
                  draggable
                  onDragStart={(e) => onDragStart(e, recipe.id)}
                > {/* Gør opskriften draggable */}
                  {recipe.title}
                </div>
              ))}
          </div>
        ))}
      </div>

      <h2>Opskrifter</h2>
      <div
        className={styles.recipeOverview}
        onDragOver={(e) => e.preventDefault()}
        onDrop={(e) => onDrop(e, null)} 
      > {/* Tillader drop uden dag */}
        {unassignedRecipes.length === 0 ? (
          <p className={styles.emptyText}>
            Træk opskrifter hertil for at fjerne dem fra din plan.
          </p>
        ) : (
          unassignedRecipes.map((recipe) => (
            <div
              key={recipe.id}
              className={styles.recipeCard}
              draggable
              onDragStart={(e) => onDragStart(e, recipe.id)}
            >  
              {recipe.title}
            </div>
          ))
        )}
      </div>
    </div>
  );
}
