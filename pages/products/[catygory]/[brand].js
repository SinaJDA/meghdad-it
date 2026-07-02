import { useRouter } from "next/router"
import db from "../../../data/db.json"
import { useEffect, useState } from "react"
import ProductCard from "../../../component/productCard/ProductCard"

function ProductsbyBrand() {

    const {catygory , brand} = useRouter().query

    const [productBrand , setProductBrand] = useState([])

    useEffect(() => {
        setProductBrand(getProducts(brand))
    },[brand])

    const getProducts = (brand) =>{
        return db[catygory].filter(item => item.brand == brand)
    }
    
    console.log(getProducts);
    
    return(
       <div className="container">
        <div className="section">
            <h1>{brand}</h1>
            <div className="row">
                {productBrand.map(item =>(
                    <div className="col" key={item.id}>
                        <ProductCard {...item}/>
                    </div>
                ))}
            </div>
        </div>
       </div>
    )
}

export default ProductsbyBrand