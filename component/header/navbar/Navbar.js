import Link from "next/link";
import style from "./navbar.module.css"
import { CiMenuBurger } from "react-icons/ci";
import { useContext } from "react";
import { AppContext } from "../../../pages/_app";

function Navbare() {
    
    const { showMenu,setShowMenu } =useContext(AppContext)

    const openMenu = () =>{
        setShowMenu('open')
    }

    return(
        <>
        <div className={style.navbar}>
            <div className="container flex">
                <ul>
                    <li>
                       <CiMenuBurger size='20px' onClick={openMenu}/>
                    </li>
                    <li>
                        <Link href='/'>صفحه اصلی</Link>
                    </li>
                    <li>
                        <Link href='/articles'>مقالات</Link>
                    </li>
                    <li>
                        <Link href='/about'>درباره ما</Link>
                    </li>
                    <li>
                        <Link href='/contact'>تماس با</Link>
                    </li>
                </ul>
                <div className={style.logo}>
                    <img src="https://meghdadit.com/src/icon.ico?v=3" alt="" />
                    <h1>MEGHDAD <samp>IT</samp></h1>
                </div>
            </div>
            
        </div>
        </>
    )
}

export default Navbare