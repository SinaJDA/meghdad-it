import Link from "next/link"
import styles from "./MainMenu.module.css"
import { useState } from "react"

function MainMenu() {

    const [laptaps , setLaptaps] = useState(false)
    const [camera , setCamera] = useState(false)
    const [phone , setPhone] = useState(false)
    const [console , setConsole] = useState(false)


    return(
        <div className={styles.menu}>
            <div className="container">
                <ul>
                    <li onMouseEnter={() => setLaptaps(true)} onMouseLeave={() => setLaptaps(false)}>
                        <Link href="/products/laptaps">لپ تاپ</Link>
                        {
                            laptaps && (<div className={styles.subMenu}>
                            <div className="container">
                                <ul>
                                    <li>
                                        <Link href='/products/laptaps/microsoft'>microsoft</Link>
                                    </li>
                                    <li>
                                        <Link href='/products/laptaps/lenovo'>lenovo</Link>
                                    </li>
                                </ul>
                            </div>
                        </div>)
                        }
                    </li>
                    <li onMouseEnter={() => setCamera(true)} onMouseLeave={() => setCamera(false)}>
                        <Link href="/products/cameras">دوربین</Link>
                         {
                            camera && (<div className={styles.subMenu}>
                            <div className="container">
                                <ul>
                                    <li>
                                        <Link href='/products/cameras/sony'>sony</Link>
                                    </li>
                                    <li>
                                        <Link href='/products/cameras/nikon'>nikon</Link>
                                    </li>
                                    <li>
                                        <Link href='/products/cameras/panasonic'>panasonic</Link>
                                    </li>
                                    <li>
                                        <Link href='/products/cameras/samsung'>samsung</Link>
                                    </li>
                                </ul>
                            </div>
                        </div>)
                        }
                    </li>
                    <li onMouseEnter={() => setPhone(true)} onMouseLeave={() => setPhone(false)}>
                        <Link href="/products/phone">موبایل</Link>
                         {
                            phone && (<div className={styles.subMenu}>
                            <div className="container">
                                <ul>
                                    <li>
                                        <Link href='/products/phone/apple'>apple</Link>
                                    </li>
                                    <li>
                                        <Link href='/products/phone/samsung'>samsung</Link>
                                    </li>
                                </ul>
                            </div>
                        </div>)
                        }
                    </li>
                    <li onMouseEnter={() => setConsole(true)} onMouseLeave={() => setConsole(false)}>
                        <Link href="/products/console"> کنسول</Link>
                         {
                            console && (<div className={styles.subMenu}>
                            <div className="container">
                                <ul>
                                    <li>
                                        <Link href='/products/console/nantendo'>nantendo</Link>
                                    </li>
                                    <li>
                                        <Link href='/products/console/ps'>ps</Link>
                                    </li>
                                    <li>
                                        <Link href='/products/console/xbox'>xbox</Link>
                                    </li>
                                </ul>
                            </div>
                        </div>)
                        }
                    </li>
                    
                </ul>
            </div>
        </div>
    )
}

export default MainMenu