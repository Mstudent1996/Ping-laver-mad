import styles from './Header.module.css'
import logo from '../../assets/logo.png'
import { NavLink } from 'react-router-dom'

export default function Header () {
    return (
      <header className={styles.headerContainer}>
        <div className={styles.logoContainer}>
        <img src={logo} alt="Logo" className={styles.logo} />
        <h1>Ping laver mad</h1>
        </div>
        <nav className={styles.navigation}>
          <NavLink
            to="/"
            className={({ isActive }) =>
              isActive ? `${styles.link} ${styles.active}` : styles.link
            }
          >
            Hjem
          </NavLink>
          <NavLink
            to="/recipes"
            className={({ isActive }) =>
              isActive ? `${styles.link} ${styles.active}` : styles.link
            }
          >
            Opskrifter
          </NavLink>
          <NavLink
            to="/emptyfridge"
            className={({ isActive }) =>
              isActive ? `${styles.link} ${styles.active}` : styles.link
            }
          >
            Tøm køleskabet
          </NavLink>
          <NavLink
            to="/mealplan"
            className={({ isActive }) =>
              isActive ? `${styles.link} ${styles.active}` : styles.link
            }
          >
            Din madplan
          </NavLink>
        </nav>
      </header>
    );
}