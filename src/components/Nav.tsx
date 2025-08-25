import { useContext, useEffect, useState } from "react";
import { FaBars } from "react-icons/fa";
import { RxCross1 } from "react-icons/rx";
import { useMatches, useNavigate } from "react-router-dom";
import { Lang, OffsetTop } from "../App";

const Nav = () => {
  console.log("render")
  const navigate = useNavigate();
  const matches = useMatches();
  const [active, setActive] = useState<{ hero: boolean, mostWanted: boolean, menu: boolean, aboutUs: boolean, contactUs: boolean }>({ hero: false, menu: false, mostWanted: false, contactUs: false, aboutUs: false })
  const [navBg, setNavBg] = useState<boolean>(false);
  const offset = useContext(OffsetTop);
  const { sectionTop } = offset ? offset : { sectionTop: { hero: 0, mostWanted: 0, menu: 0, aboutUs: 0, contactUs: 0, navLimit: 0 } }
  const [open, setOpen] = useState<boolean>(false);
  const language = useContext(Lang);
  const activeHandling = () => {
    const scroll = window.scrollY;
    if (scroll >= sectionTop.hero && scroll < sectionTop.mostWanted - 300 && scroll < sectionTop.menu - 300 && scroll < sectionTop.aboutUs - 300 && scroll < sectionTop.contactUs - 300) {
      setActive(prev => {
        return prev.hero ? prev : { hero: true, menu: false, mostWanted: false, aboutUs: false, contactUs: false }
      })
    }
    else if (scroll > sectionTop.hero && scroll >= sectionTop.mostWanted - 300 && scroll < sectionTop.menu - 300 && scroll < sectionTop.aboutUs - 300 && scroll < sectionTop.contactUs - 300) {
      setActive(prev => {
        return prev.mostWanted ? prev : { hero: false, mostWanted: true, menu: false, contactUs: false, aboutUs: false }
      })
    }
    else if (scroll > sectionTop.hero && scroll > sectionTop.mostWanted - 300 && scroll >= sectionTop.menu - 300 && scroll < sectionTop.aboutUs - 300 && scroll < sectionTop.contactUs - 300) {
      setActive(prev => {
        return prev.menu ? prev : { hero: false, mostWanted: false, menu: true, contactUs: false, aboutUs: false }
      })
    }
    else if (scroll > sectionTop.hero && scroll > sectionTop.mostWanted - 300 && scroll > sectionTop.menu - 300 && scroll >= sectionTop.aboutUs - 300 && scroll < sectionTop.contactUs - 300) {
      setActive(prev => {
        return prev.aboutUs ? prev : { hero: false, mostWanted: false, menu: false, contactUs: false, aboutUs: true }
      })
    }
    else if (scroll > sectionTop.hero && scroll > sectionTop.mostWanted - 300 && scroll > sectionTop.menu - 300 && scroll > sectionTop.aboutUs - 300 && scroll >= sectionTop.contactUs - 300) {
      setActive(prev => {
        return prev.contactUs ? prev : { hero: false, mostWanted: false, menu: false, contactUs: true, aboutUs: false }
      })
    }
  }
  const navBgHandle = () => {
    if (!open) {
      if (sectionTop.navLimit && window.scrollY >= sectionTop.navLimit - 120)
        setNavBg(true);
      else if (sectionTop.navLimit && window.scrollY < sectionTop.navLimit - 120)
        setNavBg(false);
    }
    else if (open) {
      setNavBg(true);
    }
  }
  const scrollingTo = (place: string) => {
    switch (place) {
      case "home": {
        if (matches[matches.length - 1].pathname != "/") {
          localStorage.setItem("short", "home")
          navigate("/");
        }
        window.scrollTo({ top: sectionTop?.hero });
        break;
      }
      case "about": {
        if (matches[matches.length - 1].pathname != "/") {
          localStorage.setItem("short", "about")
          navigate("/");
        }
        window.scrollTo({ top: sectionTop.aboutUs - 120 })
        break;
      }
      case "food": {
        if (matches[matches.length - 1].pathname != "/") {
          localStorage.setItem("short", "food")
          navigate("/");
        }
        window.scrollTo({ top: sectionTop.menu - 120 })
        break;
      }
      case "popular": {
        if (matches[matches.length - 1].pathname != "/") {
          localStorage.setItem("short", "popular")
          navigate("/");
        }
        window.scrollTo({ top: sectionTop.mostWanted - 120 })
        break;
      }
      case "contact": {
        if (matches[matches.length - 1].pathname != "/") {
          localStorage.setItem("short", "contact")
          navigate("/");
        }
        window.scrollTo({ top: sectionTop.contactUs - 120 })
        break;
      }
    }
  }
  useEffect(() => {
    window.matchMedia("(orientation:portrait)").addEventListener("change", () => setOpen(false));
    return () => {
      window.matchMedia("(orientation:portrait)").removeEventListener("change", () => setOpen(false));
    }
  }, [])
  useEffect(() => {
    if (localStorage.getItem("short")) {
      switch (localStorage.getItem("short")) {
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
      setTimeout(() => {
        localStorage.removeItem("short");
      }, 200);
    }
  }, [matches[matches.length - 1].pathname])
  useEffect(() => {
    activeHandling();
    window.addEventListener("scroll", activeHandling);
    return () => {
      window.removeEventListener("scroll", activeHandling);
    }
  }, [sectionTop])
  useEffect(() => {
    navBgHandle();
    window.addEventListener("scroll", navBgHandle);
    return () => {
      window.removeEventListener("scroll", navBgHandle);
    }
  }, [sectionTop, open])
  return (
    <nav className={`fixed top-0 w-full ${(navBg || matches[matches.length - 1].pathname != "/") && "backdrop-blur-sm bg-[rgba(0,0,0,60%)]"} z-[1000] flex justify-between items-center gap-30 lg:px-[60px] px-[20px] py-2.5 duration-300`}>
      <div className="logo">
        <img className=" h-[80px]" src="/assets/imgs/logo.png" alt="" />
      </div>
      <div onClick={() => { window.innerWidth <= 992 && setOpen(!open) }} className={` ${(navBg || matches[matches.length - 1].pathname != "/") && "  bg-[rgba(0,0,0,60%)] lg:bg-transparent "} ${open ? "translate-x-0" : "-translate-x-full lg:translate-x-0"} duration-300  py-4 lg:py-0 w-full  lg:w-fit flex flex-col lg:flex-row h-[calc(100vh-100px)] overflow-auto lg:overflow-visible lg:h-fit absolute z-[300] top-[100px] left-0 lg:relative lg:top-0 lg:left-0 justify-center items-center text-white gap-6`}>
        <p className={` cursor-pointer ${localStorage.getItem("lang") == "ar" ? "block" : "hidden"}`} onClick={() => { language?.setAr(prev => !prev); localStorage.setItem("lang", "en") }}>En</p>
        <p className={` cursor-pointer ${localStorage.getItem("lang") == "ar" ? "hidden" : "block"}`} onClick={() => { language?.setAr(prev => !prev); localStorage.setItem("lang", "ar") }}>Ar</p>
        <div onClick={() => navigate("/cart")} className={`${matches[matches.length - 1].pathname == "/cart" && " border-b-2 border-red-500  "} cursor-pointer relative`}>
          <img src="/assets/imgs/cart.png" alt="" />
          <p className=" w-[24px] h-[24px] flex justify-center items-center rounded-full bg-[#F9F9F9] absolute -top-3 -right-3 text-black text-[12px] ">{JSON.parse(`${localStorage.getItem("cart")}`).length}</p>
        </div>
        <ul className={` flex   ${localStorage.getItem("lang") == "ar" ? "flex-col lg:flex-row-reverse" : "flex-col lg:flex-row "} justify-between items-center gap-4`}>
          <li onClick={() => { scrollingTo("home") }} className={`${matches[matches.length - 1].pathname == "/" && active.hero && "underline decoration-red-500 underline-offset-8 "} cursor-pointer `}>{localStorage.getItem("lang") == "ar" ? "الرئيسية" : "Home"} </li>
          <li onClick={() => { scrollingTo("popular") }} className={`${matches[matches.length - 1].pathname == "/" && active.mostWanted && "underline decoration-red-500  underline-offset-8"} cursor-pointer `}>{localStorage.getItem("lang") == "ar" ? "الاصناف الاكثر طلبا" : "Most Popular Items"} </li>
          <li onClick={() => { scrollingTo("food") }} className={`${matches[matches.length - 1].pathname == "/" && active.menu && "underline decoration-red-500  underline-offset-8"} cursor-pointer  `}>{localStorage.getItem("lang") == "ar" ? "قائمة الطعام" : "Food List"} </li>
          <li onClick={() => { scrollingTo("about") }} className={`${matches[matches.length - 1].pathname == "/" && active.aboutUs && "underline decoration-red-500  underline-offset-8"} cursor-pointer `}>{localStorage.getItem("lang") == "ar" ? "من نحن" : "About Us"} </li>
          <li onClick={() => { scrollingTo("contact") }} className={`${matches[matches.length - 1].pathname == "/" && active.contactUs && "underline decoration-white underline-offset-8"}  cursor-pointer bg-[#DD1015] rounded-[10px] px-[20px] py-[10px]  text-[20px] `}>{localStorage.getItem("lang") == "ar" ? "التواصل معنا" : "Contact Us"} </li>
        </ul>
      </div>
      <div className="relative w-9 h-9 block lg:hidden ">
        <FaBars onClick={() => { setOpen(!open) }} className={`cursor-pointer text-white text-[28px]  duration-300 ${open ? "scale-0" : "scale-100"} absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2`} />
        <RxCross1 onClick={() => { setOpen(!open) }} className={`cursor-pointer text-white text-[28px]  duration-300 ${open ? "scale-100" : "scale-0"} absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 `} />
      </div>
    </nav>
  )
}

export default Nav
