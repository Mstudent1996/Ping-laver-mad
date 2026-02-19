import Header from './components/Header/Header'
import Footer from './components/Footer/Footer'
import Home from './pages/Home/Home'
import Recipes from './pages/Recipes/Recipes'
import MealPlan from './pages/MealPlan/MealPlan'
import EmptyFridge from './pages/EmptyFridge/EmptyFridge'
import SingleRecipe from './pages/SingleRecipe/SingleRecipe'
import TypePage from './pages/TypePage/TypePage'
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