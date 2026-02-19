import Search from "../../components/Search/Search";
import styles from "./EmptyFridge.module.css"
import Pagination from '../../components/Pagination/Pagination'
import RecipesList from '../../components/RecipesList/RecipesList'
import { useState, useEffect } from 'react'

const RECIPES_PER_PAGE = 10

export default function EmptyFridge () {
    const [allRecipes, setAllRecipes] = useState([])
    const [filteredRecipes, setFilteredRecipes] = useState([])
    const [searchTerm, setSearchTerm] = useState("")
    const [currentPage, setCurrentPage] = useState(1)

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
                const typeArray = Array.isArray(recipe.type)
                  ? recipe.type
                  : [recipe.type];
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
        let filtered = [...allRecipes]
        if (searchTerm) {
          filtered = filtered.filter((recipe) =>
            recipe.ingredients.some((ingredient) =>
              ingredient.toLowerCase().includes(searchTerm.toLowerCase())
            )
          );
        }
        

        setFilteredRecipes(filtered)
        setCurrentPage(1)
    }, [allRecipes, searchTerm])

    const totalPages = Math.ceil(filteredRecipes.length / RECIPES_PER_PAGE)

    const indexOfLast = currentPage * RECIPES_PER_PAGE

    const indexOfFirst = indexOfLast - RECIPES_PER_PAGE

    const currentRecipes = filteredRecipes.slice(indexOfFirst, indexOfLast)

    const types = [...new Set(allRecipes.map((p) => p.type))];

    return (
        <div className={styles.emptyFridgeContainer}>
            <h1 className={styles.header}>Tøm køleskabet</h1>
            <h3 className={styles.emptyFridgeHeading}>Skriv en ingrediens der skal til at bruges</h3>
            <p className={styles.infoText}>Ping finder dig nogle opskrifter</p>
            <Search 
            searchTerm={searchTerm}
            setSearchTerm={setSearchTerm}
            types={types}
            />

            <p className={styles.foundRecipes}>{filteredRecipes.length} opskrifter fundet</p>

            <RecipesList recipes ={currentRecipes} />

            <Pagination 
            currentPage={currentPage}
            totalPages={totalPages}
            setCurrentPage={setCurrentPage} />
        </div>
    )
}