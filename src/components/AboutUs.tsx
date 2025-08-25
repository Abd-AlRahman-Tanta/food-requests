import { useContext, useEffect, useRef } from "react";
import { OffsetTop } from "../App";

const AboutUs = () => {
  const offsetTop = useContext(OffsetTop);
  const { setSectionTop } = offsetTop ? offsetTop : { setSectionTop: () => { } };
  const aboutUs = useRef<HTMLDivElement | null>(null)
  const firstDiv = useRef<HTMLDivElement | null>(null)
  const setAboutUSOffsetTop = () => {
    setSectionTop(prev => {
      if (aboutUs.current && firstDiv.current && prev.aboutUs != (aboutUs.current?.offsetTop + firstDiv.current.offsetTop)) {
        return { ...prev, aboutUs: aboutUs.current?.offsetTop + firstDiv.current.offsetTop }
      }
      else {
        return prev
      }
    })
  }
  useEffect(() => {
    setAboutUSOffsetTop();
    window.matchMedia("(orientation:portrait)").addEventListener("change", setAboutUSOffsetTop);
    return () => {
      window.matchMedia("(orientation:portrait)").removeEventListener("change", setAboutUSOffsetTop);
    }
  }, [])
  return (
    <div ref={firstDiv} className="min-h-[1000px] relative flex justify-center items-center  overflow-hidden ">
      <img className="absolute w-full h-full left-0 top-0 z-10 " src="/assets/imgs/blackbg.png" alt="" />
      <img className="absolute -top-10 right-0 z-20   " src="/assets/imgs/plant1.png" alt="" />
      <img className="absolute top-0  left-1/2 -translate-x-1/2 z-20   " src="/assets/imgs/white-stars2.png" alt="" />
      <img className="absolute -bottom-10  left-1/3 -translate-x-1/2 z-20   " src="/assets/imgs/white-stars2.png" alt="" />
      <img className=" absolute bottom-20 right-0  z-20 " src="/assets/imgs/plant2.png" alt="" />
      <div ref={aboutUs} className=" overflow-hidden my-6 bg-[#251F1D] rounded-[30px] mx-[20px] lg:mx-[60px]  flex flex-col lg:flex-row justify-center items-center relative z-30 text-white ">
        <img className=" w-full lg:w-1/2 object-cover   " src="/assets/imgs/man.png" alt="" />
        <div dir={`${localStorage.getItem("lang") == "ar" ? "rtl" : "ltr"}`} className=" rounded-[30px] bg-[#251F1D] p-6 lg:py-[50px] lg:pl-[44px] lg:pr-[116px] ">
          <h2 className=" text-[40px] font-medium mb-[24px] " > {localStorage.getItem("lang") == "ar" ? "عن سندويشتي" : "About US"} </h2>
          <p className=" text-[28px] "> {localStorage.getItem("lang") == "ar" ? "اضف نص اضف نص اضف نص اضف نص اضف نص اضف نص اضف نص  اضف نص اضف نص اضف نص اضف نص اضف نص اضف نص اضف نص اضف نص اضف نص اضف نص اضف نص اضف نص اضف نص اضف نص " : "Lorem ipsum dolor sit amet consectetur adipisicing elit. Ab neque ea nihil tempore voluptate vitae recusandae alias. Error pariatur tempore praesentium corporis? Tempore et asperiores, minus perferendis ipsam totam nobis."} </p>
        </div>
      </div>
    </div>
  )
}

export default AboutUs
