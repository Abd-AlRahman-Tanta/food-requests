import { useContext, useEffect, useRef, useState } from "react";
import { OffsetTop } from "../App";

const Hero = () => {
  console.log("hero")
  const [move, setMove] = useState<number>(0);
  const count = useRef<number>(0);
  const [auto, setAuto] = useState<boolean>(true);
  const offsetTop = useContext(OffsetTop);
  const { setSectionTop } = offsetTop ? offsetTop : { setSectionTop: () => { } };
  const hero = useRef<HTMLDivElement | null>(null)
  const offset = useContext(OffsetTop);
  const { sectionTop } = offset ? offset : { sectionTop: { hero: 0, mostWanted: 0, menu: 0, aboutUs: 0, contactUs: 0, navLimit: 0 } }
  const stopSlider = () => {
    if (window.scrollY >= sectionTop.navLimit - 120)
      setAuto(false);
    else
      setAuto(true)
  }
  const setHomeOffsetTop = () => {
    setSectionTop(prev => {
      if (prev.hero != hero.current?.offsetTop && hero.current) {
        return { ...prev, hero: hero.current?.offsetTop }
      }
      else {
        return prev
      }
    })
  }
  useEffect(() => {
    stopSlider();
    window.addEventListener("scroll", stopSlider);
    return () => {
      window.removeEventListener("scroll", stopSlider);
    }
  }, [sectionTop])
  useEffect(() => {
    setHomeOffsetTop();
    window.matchMedia("(orientation:portrait)").addEventListener("change", setHomeOffsetTop);
    return () => {
      window.matchMedia("(orientation:portrait)").removeEventListener("change", setHomeOffsetTop)
    }
  }, [])
  useEffect(() => {
    if (!auto) {
      return;
    }
    else {
      const repeat = setInterval(() => {
        if (count.current == 0) {
          setMove(1);
          count.current = 1;
        }
        else if (count.current == 1) {
          setMove(0);
          count.current = 0;
        }
      }, 3000);
      return () => {
        clearInterval(repeat)
      }
    }
  }, [auto])
  return (
    <div ref={hero} className={`min-h-screen relative flex justify-center items-center `} >
      <div className="layer w-full h-full bg-[rgba(0,0,0,30%)] absolute top-0 left-0 z-20 "></div>
      <div className="images absolute top-0 left-0 w-full h-full z-10 flex flex-col justify-start items-end overflow-hidden ">
        <img style={{ transform: `translateY(-${move * 100}%)` }} className=" duration-300 w-full h-full block shrink-0   " src="/assets/imgs/hero1.png" alt="" />
        <img style={{ transform: `translateY(-${move * 100}%)` }} className=" duration-300 w-full h-full block  shrink-0 " src="/assets/imgs/hero2.png" alt="" />
      </div>
      <div dir={localStorage.getItem("lang") == "ar" ? "rtl" : "ltr"} className="z-30 relative w-full ">
        <h1 className=" max-w-[550px] text-white font-medium text-[36px] mx-[20px] lg:mx-[165px] " >{localStorage.getItem("lang") == "ar" ? "عنوانك للاستمتاع بالنكهة السورية الأصيلة من الشاورما للبروستد والسناك." : "Your destination for enjoying authentic Syrian flavors, from shawarma to fried chicken and snacks."}</h1>
      </div>
      <div className="circuits flex flex-col justify-center items-center gap-4 absolute top-[20%] right-[20px] lg:right-[60px] -translate-y-1/2 z-30 ">
        <span onClick={() => { setMove(0); count.current = 0; setAuto(false); setTimeout(() => { setAuto(true) }), 1000 }} className={` w-[20px] h-[20px] ${move == 0 ? "bg-white" : "bg-gray-500"} rounded-full cursor-pointer `}></span>
        <span onClick={() => { setMove(1); count.current = 1; setAuto(false); setTimeout(() => { setAuto(true) }), 1000 }} className={` w-[20px] h-[20px] ${move == 1 ? "bg-white" : "bg-gray-500"} rounded-full cursor-pointer `}></span>
      </div>
    </div>
  )
}

export default Hero
