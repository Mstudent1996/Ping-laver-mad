import styles from './Pagination.module.css'

export default function Pagination ({
    currentPage,
    totalPages,
    setCurrentPage,
}) {
    return (
        <div className={styles.pagination}>
            <button onClick={() => setCurrentPage(currentPage - 1)} disabled={currentPage === 1} className={styles.button}>
                Forrige
            </button>

            <span>Side {currentPage} af {totalPages}</span>

            <button onClick={() => setCurrentPage(currentPage + 1)} disabled={currentPage === totalPages} className={styles.button}>
                Næste
            </button>
        </div>
    )
}