import Link from "next/link"
import styles from "./offCanvesMenu.module.css"
import { MdClose } from "react-icons/md";
import { FaAngleDown } from "react-icons/fa6";
import { useContext, useState } from "react";
import App from "next/app";
import { AppContext } from "../../pages/_app";

function OffCanvesMenu() {

    const {showMenu,setShowMenu} =useContext(AppContext)

    const cloesMenu = () => {
        setShowMenu('close')
    }

    return(
        <aside className={showMenu == 'open' ? `${styles.OffCanvesMenu}` : 'cloes'}>
            <div className={styles.OffCanvesHeader}>
                <h3>MEGHDAD IT</h3>
                <MdClose size='20px' onClick={cloesMenu}/>
            </div>
            <ul>
                <li>
                    <Link href='/products/laptaps'>لپ تاپ</Link>
                    <FaAngleDown />
                </li>
                <li>
                    <Link href='/products/cameras'>دوربین</Link>
                    <FaAngleDown />
                </li>
                <li>
                    <Link href='/products/phone'>موبایل</Link>
                    <FaAngleDown />
                </li>
                <li>
                    <Link href='/products/console'>کنسول</Link>
                    <FaAngleDown />
                </li>
            </ul>
        </aside>
    )
}

export default OffCanvesMenu