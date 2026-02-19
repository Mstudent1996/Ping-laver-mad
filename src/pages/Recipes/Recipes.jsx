import { useEffect, useState } from "react";
import RecipesList from "../../components/RecipesList/RecipesList";
import FilterPanel from "../../components/FilterPanel/FilterPanel";
import Pagination from "../../components/Pagination/Pagination";
import styles from './Recipes.module.css'

const RECIPES_PER_PAGE = 10;

export default function Recipes() {
  const [allRecipes, setAllRecipes] = useState([]);
  const [filteredRecipes, setFilteredRecipes] = useState([]);
  const [types, setTypes] = useState([]);
  const [selectedType, setSelectedType] = useState("");
  const [sortOption, setSortOption] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchRecipes = async () => {
      try {
        const res = await fetch("/recipes.json");
        if (!res.ok) {
          throw new Error("Netværksfejl: " + res.status);
        }

        const data = await res.json(); // data er nu et array

        setAllRecipes(data);
        setFilteredRecipes(data);

        const allTypes = [
          ...new Set(
            data.reduce((acc, recipe) => {
              const typeArray = Array.isArray(recipe.type) ? recipe.type : [recipe.type];
              return acc.concat(typeArray);
            }, [])
          ),
        ];

        setTypes(allTypes.sort());
        setError(null);
      } catch (err) {
        console.error("Fejl ved hentning af opskrifter:", err);
        setError("Kunne ikke hente opskrifter. Prøv igen senere.");
      }
    };

    fetchRecipes();
  }, []);

  useEffect(() => {
    let filtered = [...allRecipes];

    if (selectedType) {
      filtered = filtered.filter((r) =>
        Array.isArray(r.type)
          ? r.type.includes(selectedType)
          : r.type === selectedType
      );
    }

    if (sortOption === "title-asc") {
      filtered.sort((a, b) => a.title.localeCompare(b.title));
    } else if (sortOption === "title-desc") {
      filtered.sort((a, b) => b.title.localeCompare(a.title));
    }

    setFilteredRecipes(filtered);
    setCurrentPage(1);
  }, [allRecipes, selectedType, sortOption]);

  const totalPages = Math.ceil(filteredRecipes.length / RECIPES_PER_PAGE);
  const indexOfLast = currentPage * RECIPES_PER_PAGE;
  const indexOfFirst = indexOfLast - RECIPES_PER_PAGE;
  const currentRecipes = filteredRecipes.slice(indexOfFirst, indexOfLast);

  return (
    <div className={styles.recipes}>
      <h1>Pings opskrifter</h1>
      <FilterPanel
        selectedType={selectedType}
        setSelectedType={setSelectedType}
        sortOption={sortOption}
        setSortOption={setSortOption}
        types={types}
      />

      <p className={styles.foundRecipes}>{filteredRecipes.length} opskrifter fundet</p>

      <RecipesList recipes={currentRecipes} />

      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        setCurrentPage={setCurrentPage}
      />
    </div>
  );
}
