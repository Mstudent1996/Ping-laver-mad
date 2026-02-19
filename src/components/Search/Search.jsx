import styles from "./Search.module.css"

export default function Search ({
    searchTerm,
    setSearchTerm,
    types = [],
}) {
    return (
        <div className={styles.searchPanel}>
            <input type="text" placeholder="Del ingrediensen der skal til at bruges" value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} className={styles.searchBar}/>
        </div>
    )
}