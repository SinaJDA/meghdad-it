import { FaInstagram, FaLinkedin, FaTelegram, FaXTwitter } from "react-icons/fa6"
import styles from "./foother.module.css"

function Foother() {
    return(
        <div className={styles.foother}>
            <div className="container">
                <div className="row">
                    <div className="col">
                        <h4>راهنما</h4>
                        <ul>
                            <li>تضمین اصالت کالا</li>
                            <li>شرایط عودت کالا</li>
                            <li>نحوه ارسال کالا</li>
                            <li>راهنمای خرید</li>
                        </ul>
                    </div>

                    <div className="col">
                        <h4>خدمات</h4>
                         <ul>
                            <li>مشاوره رایگان</li>
                            <li>پشتیبانی</li>
                            <li>تبلیغات</li>
                            <li>اعتبار سنجی خریداران</li>
                            <li>اسمبل آنلاین</li>
                            <li>خرید سازمانی</li>
                        </ul>
                    </div>

                    <div className="col">
                        <h4>مقداد آی تی </h4>
                        <ul>
                            <li>مجوز و گواهینامه‌ها</li>
                            <li>قوانین و مقررات</li>
                            <li>حریم خصوصی</li>
                            <li>گارانتی در مقداد آی تی</li>
                        </ul>
                    </div>

                    <div className={`col ${styles.socials}`} >
                        <h4>

با ما در ارتباط باشید.
</h4>

                        <ul>
                            <li><FaInstagram size="30px" /></li>
                            <li><FaXTwitter size="30px"/></li>
                            <li><FaTelegram size="30px" /></li>
                            <li><FaLinkedin size="30px" /></li>
                        </ul>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Foother