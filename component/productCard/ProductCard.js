import styles from "./productsCard.module.css"

function ProductCard({image , text , price}) {
    return(
       <>
       <div className={styles.cardContainer}>
        <div className={styles.cardHeader}>
            <img src={image} alt="5485" />

        </div>
        <div className={styles.cardMiddle}>
            <p>{text}</p>
        </div>
        <div className={styles.cardFoother}>
            <button>افزودن به سبد خرید</button>
            <p>{price}</p>
        </div>
       </div>
       </>
    )
}

export default ProductCard