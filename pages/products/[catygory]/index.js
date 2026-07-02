import { useRouter } from "next/router"
import db from "../../../data/db.json"
import { useEffect, useState } from "react"
import ProductCard from "../../../component/productCard/ProductCard"
import style from "../../../styles/ProductsbyCatgory.module.css"




function ProductsbyCatgory() {

    
    const roter = useRouter().query.catygory
    
    const [product , setProduct] = useState([])

    const [searchKey , setSearchKey] =useState('')

    useEffect(() => {
        if (roter && db[roter]) {
            setProduct(db[roter])
        }
        setSearchKey('')
    }, [roter])
    

    useEffect(() =>{
        if(searchKey){
            const searchProduct = db[roter].filter(item => item.text.includes(searchKey))
        setProduct(searchProduct)
        }else{
            setProduct(db[roter])
        }
    },[searchKey])

    
    return(
        <>
        <div className="container">
            <div className={`section ${style.searchContainer}`}>
                <input onChange={(e) => setSearchKey(e.target.value)} type="text" placeholder="دنبال چی میگردی؟" value={searchKey} className={`${style.search}`} />
            </div>

            <div className="section">
                <h1>محصولات({roter})</h1>
                <div className="row">
                {
                   Array.isArray(product) && 
                    product.map((item) => (
                        <div className="col" key={item.id}>
                            <ProductCard {...item}/>
                        </div>
                    ))
                }
                </div>
            </div>
        </div>
        </>
    )
}

export default ProductsbyCatgory