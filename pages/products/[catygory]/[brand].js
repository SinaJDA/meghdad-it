import { useRouter } from "next/router"
import db from "../../../data/db.json"
import { useEffect, useState } from "react"
import ProductCard from "../../../component/productCard/ProductCard"

function ProductsbyBrand() {

    const {catygory , brand} = useRouter().query

    const [productBrand , setProductBrand] = useState([])

    useEffect(() => {
        if (catygory && brand) {
            setProductBrand(getProducts(brand))
        }
    },[catygory, brand])

    const getProducts = (brand) =>{
        if (!db[catygory]) return [] ;
        return db[catygory].filter(item => item.brand == brand)
    }
        
    return(
       <div className="container">
        <div className="section">
            <h1>{brand}</h1>
            <div className="row">
                {
                    Array.isArray(productBrand) &&
                    productBrand.map(item =>(
                    <div className="col" key={item.id}>
                        <ProductCard {...item}/>
                    </div>
                ))
                }
            </div>
        </div>
       </div>
    )
}

export default ProductsbyBrand