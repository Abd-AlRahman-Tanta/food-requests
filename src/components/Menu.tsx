import { useContext, useEffect, useRef, useState } from "react";
import { foodMenu } from "..";
import { OffsetTop } from "../App";
import Card from "./Card";

const Menu = () => {
  console.log("menu")
  const offsetTop = useContext(OffsetTop);
  const { setSectionTop } = offsetTop ? offsetTop : { setSectionTop: () => { } };
  const menu = useRef<HTMLHeadingElement | null>(null)
  let counter: number = 0;
  const [type, setType] = useState<string>("all");
  const [pagination, setPagination] = useState<number>(0);
  const setMenuOffsetTop = () => {
    setSectionTop(prev => {
      if (prev.menu != menu.current?.offsetTop && menu.current) {
        return { ...prev, menu: menu.current?.offsetTop }
      }
      else {
        return prev
      }
    })
  }
  useEffect(() => {
    setMenuOffsetTop();
    window.matchMedia("(orientation:portrait)").addEventListener("change", setMenuOffsetTop);
    return () => {
      window.matchMedia("(orientation:portrait)").removeEventListener("change", setMenuOffsetTop);
    }
  }, [])
  return (
    <div ref={menu} className=" relative overflow-hidden bg-black " >
      <img className="absolute w-full h-full left-0 top-0 z-10 " src="/assets/imgs/blackbg.png" alt="" />
      <img className="absolute -top-30 left-0 z-20   " src="/assets/imgs/right.png" alt="" />
      <img className="absolute top-1/2 -translate-y-1/2 right-0 z-20   " src="/assets/imgs/white-stars.png" alt="" />
      <img className=" absolute -bottom-40 left-0  z-20  " src="/assets/imgs/red-plant.png" alt="" />
      <img className=" absolute bottom-1/2 translate-y-1/2 -left-20  z-20 " src="/assets/imgs/plant2.png" alt="" />
      <div className="relative z-30 pt-16  ">
        <h1 className=" font-semibold text-white mx-[20px] text-[40px] lg:mx-[60px] text-center "> {localStorage.getItem("lang") == "ar" ? "المينو" : "Menu"} </h1>
        <div className="my-8 flex flex-col lg:flex-row justify-start lg:justify-end items-center mx-[20px] lg:mx-[60px]  ">
          <p className={` font-semibold cursor-pointer py-2 px-[30px] rounded-[20px] ${type == "all" ? " bg-white text-red-500 " : " bg-black text-white "} `} onClick={() => { setType("all"); counter = 0; setPagination(0) }} > {localStorage.getItem("lang") == "ar" ? "جميع الاصناف" : "All Types"} </p>
          <p className={` font-semibold cursor-pointer py-2 px-[30px] rounded-[20px] ${type == "meat" ? " bg-white text-red-500 " : " bg-black text-white "} `} onClick={() => { setType("meat"); counter = 0; setPagination(0) }} > {localStorage.getItem("lang") == "ar" ? "الشاورما" : "Meat"} </p>
          <p className={` font-semibold cursor-pointer py-2 px-[30px] rounded-[20px] ${type == "prosted" ? " bg-white text-red-500 " : " bg-black text-white "} `} onClick={() => { setType("prosted"); counter = 0; setPagination(0) }} > {localStorage.getItem("lang") == "ar" ? "البروستد" : "Fried/Roasted"} </p>
          <p className={` font-semibold cursor-pointer py-2 px-[30px] rounded-[20px] ${type == "sandwitch" ? " bg-white text-red-500 " : " bg-black text-white "} `} onClick={() => { setType("sandwitch"); counter = 0; setPagination(0) }} > {localStorage.getItem("lang") == "ar" ? "السندويش" : "Sandwitch"} </p>
        </div>
        <div className="grid grid-cols-[repeat(auto-fit,minmax(200px,1fr))] lg:grid-cols-4  justify-center items-center gap-5 px-[20px]  lg:px-[60px]  ">
          {
            [...foodMenu].filter((request) => {
              if (type == "all") {
                counter++;
                return true;
              }
              else if (type == "meat") {
                if (request.categoryEn == "Meat") {
                  counter++;
                  return true;
                }
              }
              else if (type == "prosted") {
                if (request.categoryEn == "Fried/Roasted") {
                  counter++;
                  return true;
                }
              }
              else if (type == "sandwitch") {
                if (request.categoryEn == "Sandwich") {
                  counter++;
                  return true;
                }
              }
            }).slice(pagination * 8, ((1 + pagination) * 8)).map((meal) => {
              return (
                <div key={meal.id} className={`  w-full  rounded-[48px]  `}>
                  <Card foodImage={meal.image} foodName={{ nameAr: meal.nameAr, nameEn: meal.nameEn }} id={meal.id} price={meal.price} />
                </div>
              )
            })
          }
        </div>
        <div className="flex flex-wrap mx-[20px] lg:mx-[60px] justify-center items-center my-24 gap-10">
          {
            [...Array(Math.ceil(counter / 8))].map((x, num) => {
              return (
                <div onClick={() => setPagination(num)} key={num} className={` w-[50px] h-[50px] rounded-full  cursor-pointer ${pagination == num ? "bg-gray-500 text-white" : "text-gray-500 bg-white"} text-[20px] font-medium flex justify-center items-center  `}>
                  {num + 1}
                  <p className="hidden">{x}</p>
                </div>
              )
            })
          }
        </div>
      </div>
    </div >
  )
}

export default Menu
