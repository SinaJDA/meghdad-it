import style from "../styles/dv.module.css"
import Link from "next/link"
import ProductCard from "../component/productCard/ProductCard";
import db from "../data/db.json"

export default function Home() {
    console.log(db);
    
    return (
        <div className="container">
            <div className={style.dv}>
            </div>
            <Link className="link"  href="/products/laptaps"><h1>لپ تاپ</h1></Link>
            <div className="row">
                {
                    db.laptaps.slice(0 , 4).map((item) => (
                        <div key={item.id} className="col">
                            <ProductCard {...item}/>
                        </div>
                    ))
                }

            </div>

             <Link className="link" href="/products/cameras"><h1>دوربین</h1></Link>
            <div className="row">
                {
                    db.cameras.slice(0 , 4).map((item) => (
                        <div key={item.id} className="col">
                            <ProductCard {...item}/>
                        </div>
                    ))
                }

            </div>

             <Link className="link"  href="/products/phone"><h1>موبایل</h1></Link>
            <div className="row">
                {
                    db.phone.slice(0 , 4).map((item) => (
                        <div key={item.id} className="col">
                            <ProductCard {...item}/>
                        </div>
                    ))
                }

            </div>

             <Link className="link"  href="/products/console"><h1>کنسول</h1></Link>
            <div className="row">
                {
                    db.console.slice(0 , 4).map((item) => (
                        <div key={item.id} className="col">
                            <ProductCard {...item}/>
                        </div>
                    ))
                }

            </div>
        </div>
    )
}