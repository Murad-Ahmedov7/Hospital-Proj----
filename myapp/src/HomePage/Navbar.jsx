import { Link, replace, useLocation, useNavigate } from "react-router-dom";
import styles from "./Navbar.module.css";
import { useEffect, useState, useTransition } from "react";
import { IoIosLogIn } from "react-icons/io";
import { FaBalanceScale } from "react-icons/fa";
import { FaRegHeart } from "react-icons/fa";
import { RiShoppingBasketLine } from "react-icons/ri";
import { useTranslation } from "react-i18next";


export default function Navbar() {

const links = [
  { id: "home" },
  { id: "services" },
  { id: "apps" },
  { id: "testimonials" },
  { id: "about-us" }
];

  const options = [
    { id: 1, label: "Balance", icon: <FaBalanceScale size={18} /> },
    { id: 2, label: "Favorites", icon: <FaRegHeart size={18} /> },
    { id: 3, label: "Basket", icon: <RiShoppingBasketLine size={18} /> }
  ];

    const location=useLocation()
    const navigate=useNavigate()

const handleClick = (e) => {
    if (location.pathname !== "/") {
       e.preventDefault();
      navigate("/");
    }
  };
  

  const [firstScrollDone, setFirstScrollDone] = useState(false);

  const [isOpen,setIsOpen]=useState(false)


  useEffect(() => {
    const handleScroll = () => {
      if (!firstScrollDone) {
        setFirstScrollDone(true);
        console.log("İlk dəfə scroll edildi!");
      }
      if(window.scrollY===0){
        console.log("scroll en basdadi")
        setFirstScrollDone(false)
        
      }
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, [firstScrollDone]);   


const { t, i18n } = useTranslation(); 

    

    return (

        <div className={`flex gap-10 2xl:justify-between  lg:ml-3 ${firstScrollDone? "border-4":''}   justify-center font-oswald text-[#1F1534]   fixed   w-full pr-[8%] h-14 pt-6 rounded-[30px]  z-20 `}>
           <Link to='/' className=" lg:w-[350px] h-[100px] lg:mt-[-13px] 2xl:w-[30%] 2xl:ml-[8%]"><img className="w-[200px] h-[50px]" src="/images/mediflow-logo.png" alt="Image not found" /></Link>

           <div className="flex gap-10 xl:mr-5 2xl:justify-end 2xl:w-[14%]   ">
                    {   
            links.map((link)=>(
                <a
                    key={link.id}
                     href={`#${link.id}`}
                         onClick={(e) => handleClick(e)}
                    className={styles.navlink}  
                >
                     {t(`navbar.${link.id}`)}

                </a>    
            ))
        }
           </div>

            <div className="flex gap-4 w-[400px] ml-4 ">
          <button className="flex gap-3   mt-[-6px] h-10 lg:w-30 xl:w-40 lg:px-1 px-5 justify-center   items-center    rounded-2xl border-1 text-white bg-gradient-to-br from-white to-blue-600 hover:bg-gradient-to-bl focus:ring-4 focus:outline-none focus:ring-white dark:focus:ring-green-800 ">
              <IoIosLogIn  size={21}/>
              <p className="font-semibold">{t("navbar.signup")}</p>
          </button>

          

          <select name="Language"  onChange={(e) => i18n.changeLanguage(e.target.value)}>
            <option value="en">En</option>
           <option value="az">Az</option>
          </select>

          <div className="flex flex-col  mt-[5px]">
              <div className="" onClick={()=>setIsOpen(!isOpen)}>{t("navbar.myShopping.title")}</div>
              {
                isOpen &&(
            <div className="bg-white justify-center      px-5 flex flex-col gap-5 h-[160px] ">
            <div className="flex gap-2   ">  <FaBalanceScale  size={20} /> <span>{t("navbar.myShopping.balance")}</span></div>
            <div className="flex gap-2">  <FaBalanceScale  size={20} /> <span>{t("navbar.myShopping.balance")}</span></div>
            <div className="flex gap-2">  <RiShoppingBasketLine  size={20} /> <span>{t("navbar.myShopping.basket")}</span></div>
            <div className="flex gap-2">  <FaRegHeart  size={20} /> <span>{t("navbar.myShopping.favorites")}</span></div>
          </div>
                )
              }
          </div>
        
            </div>
        </div>
    )
}
