import Header from './components/Header/Header.jsx'
import Footer from './components/Footer/Footer.jsx'
import Home from './pages/Home/Home.jsx'
import Recipes from './pages/Recipes/Recipes.jsx'
import MealPlan from './pages/MealPlan/MealPlan.jsx'
import EmptyFridge from './pages/EmptyFridge/EmptyFridge.jsx'
import SingleRecipe from './pages/SingleRecipe/SingleRecipe.jsx'
import TypePage from './pages/TypePage/TypePage.jsx'
import { Routes, Route } from "react-router-dom";
import styles from './App.module.css'

export default function App () {
    return (
      <div className={styles.appContainer}>
        <Header />
        <main className={styles.mainContent}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/recipes" element={<Recipes />} />
            <Route path="/emptyfridge" element={<EmptyFridge />} />
            <Route path="/mealplan" element={<MealPlan />} />
            <Route path="recipes/:id" element={<SingleRecipe />} />
            <Route
              path="/recipes/type/:type"
              element={<TypePage />}
            />
          </Routes>
        </main>
        <Footer />
      </div>
    );
}
