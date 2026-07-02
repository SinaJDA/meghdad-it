import style from "../../styles/contact.module.css"
import { FaPhone } from "react-icons/fa6" 
import { IoLocationSharp } from "react-icons/io5"
import { IoTimeSharp } from "react-icons/io5"


function Contact() {
    return(
        <div className="container">
            <div className={style.contactContainer}>
                <h3>پیگیری سفارش، انتقاد و پیشنهاد</h3>
                <p>برای پیگیری یا سؤال درباره سفارش و ارسال پیام بهتر است از فرم زیر استفاده کنید</p>

                <form action="">
                    <div className={style.inputBox}>
                        <label htmlFor="fullName">name</label>
                        <input type="text" id="fullName" />
                    </div>

                    <div className={style.inputBox}>
                        <label htmlFor="number">number</label>
                        <input type="text" id="number" />
                    </div>

                    <div className={style.inputBox}>
                        <label htmlFor="emil">emil</label>
                        <input type="text" id="emil" />
                    </div>

                    <div className={style.inputBox}>
                        <label htmlFor="order">order</label>
                        <input type="text" id="order" />
                    </div>

                    <div className={style.inputBox}>
                        <label htmlFor="erea">text</label>
                        <textarea type="text" id="erea"></textarea>
                    </div>
                   
                </form>
            </div>
             <div>
                        <div className={style.contactbox}>
                            <FaPhone size="25px" color="#666" />
                            <p>
                                تلفن فروش:45691000 - داخلی 2

خدمات پس از فروش:داخلی 3

پیگیری سفارشات:داخلی 
                            </p>
                        </div>

                        <div className={style.contactbox}>
                            <IoTimeSharp size="25px" color="#666" />
                            <p>
                                ساعت کاری مجموعه: شنبه تا چهارشنبه (از ساعت ۹ تا ۱۸) پنجشنبه (از ساعت ۹ الی ۱۴)
                            </p>
                        </div>

                        <div className={style.contactbox}>
                            <IoLocationSharp size="25px" color="#666" />
                            <p>
                                نشانی (دفتر مرکزی):تهران، خیابان ایرانشهر جنوبی، پلاک 97، واحد 1
                            </p>
                        </div>

                    </div>
        </div>

        
    )
}

export default Contact