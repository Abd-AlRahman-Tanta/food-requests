import { useContext } from "react";
import { OffsetTop } from "../App";

const Footer = () => {
  const offset = useContext(OffsetTop);
  const { sectionTop } = offset ? offset : { sectionTop: { hero: 0, mostWanted: 0, menu: 0, aboutUs: 0, contactUs: 0, navLimit: 0 } }
  const scrollingTo = (place: string) => {
    switch (place) {
      case "home": {
        window.scrollTo({ top: sectionTop?.hero });
        break;
      }
      case "about": {
        window.scrollTo({ top: sectionTop.aboutUs - 120 })
        break;
      }
      case "food": {
        window.scrollTo({ top: sectionTop.menu - 120 })
        break;
      }
      case "popular": {
        window.scrollTo({ top: sectionTop.mostWanted - 120 })
        break;
      }
      case "contact": {
        window.scrollTo({ top: sectionTop.contactUs - 120 })
        break;
      }
    }
  }
  return (
    <div className=" flex flex-col justify-center items-center gap-5 min-h-[416px] bg-[#251F1D] px-[20px] lg:px-[60px] py-10 text-white ">
      <img src="/assets/imgs/logo.png" alt="" />
      <div className={` flex justify-center items-center gap-8  ${localStorage.getItem("lang") == "ar" ? "lg:flex-row-reverse flex-col" : "lg:flex-row flex-col"} text-[24px] `}>
        <p onClick={() => scrollingTo("home")} className=" cursor-pointer text-center "> {localStorage.getItem("lang") == "ar" ? "الرئيسية" : "Home"} </p>
        <p onClick={() => scrollingTo("popular")} className=" cursor-pointer text-center "> {localStorage.getItem("lang") == "ar" ? "الأصناف الأكثر طلباً" : "Most Popular Items"} </p>
        <p onClick={() => scrollingTo("food")} className=" cursor-pointer text-center "> {localStorage.getItem("lang") == "ar" ? "قائمة الطعام" : "Food List"} </p>
        <p onClick={() => scrollingTo("about")} className=" cursor-pointer text-center "> {localStorage.getItem("lang") == "ar" ? "من نحن" : "About Us"} </p>
        <p onClick={() => scrollingTo("contact")} className=" cursor-pointer text-center "> {localStorage.getItem("lang") == "ar" ? "المقالات" : "Contact Us"} </p>
      </div>
      <div className=" flex justify-center items-center gap-3 ">
        <a href=""><img src="/assets/imgs/Linkedin.png" alt="" /></a>
        <a href=""><img src="/assets/imgs/facebook.png" alt="" /></a>
        <a href=""><img src="/assets/imgs/Twitter.png" alt="" /></a>
      </div>
    </div>
  )
}

export default Footer
