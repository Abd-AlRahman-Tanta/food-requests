import { useContext, useEffect, useRef, useState, type TouchEvent } from "react";
import { MdKeyboardDoubleArrowLeft, MdKeyboardDoubleArrowRight } from "react-icons/md";
import { foodMenu } from "..";
import { OffsetTop } from "../App";
import Card from "./Card";
import CartIcon from "./CartIcon";

const MostWanted = () => {
  console.log("mostwanted")
  const offsetTop = useContext(OffsetTop);
  const { setSectionTop } = offsetTop ? offsetTop : { setSectionTop: () => { } };
  const mostWanted = useRef<HTMLHeadingElement | null>(null)
  const navLimit = useRef<HTMLDivElement | null>(null)
  const leng = useRef<number>(foodMenu.filter(food => food.popular).length);
  const [count, setCount] = useState<number>(0);
  let t: boolean = false;
  let x: number = 0;
  let h: number = 0;
  let y: number = 0;
  let v: number = 0;
  const moveToLeft = () => {
    if (window.innerWidth >= 992 && count == leng.current - 3) {
      setCount(0);
    }
    else if (window.innerWidth >= 992 && count != leng.current - 3) {
      setCount(count + 1);
    }
    else if (window.innerWidth < 992 && count == leng.current - 1) {
      setCount(0);
    }
    else if (window.innerWidth < 992 && count != leng.current - 1) {
      setCount(count + 1)
    }
  }
  const moveToRight = () => {
    if (window.innerWidth >= 992 && count == 0) {
      setCount(leng.current - 3);
    }
    else if (window.innerWidth >= 992 && count != 0) {
      setCount(count - 1);
    }
    else if (window.innerWidth < 992 && count == 0) {
      setCount(leng.current - 1)
    }
    else if (window.innerWidth < 992 && count != 0) {
      setCount(count - 1)
    }
  }
  const itIsTouch = (event: TouchEvent): void => {
    t = true;
    x = event.touches[0].clientX;
    y = event.touches[0].clientY;
  }
  const itIsMove = (): void => {
    t = false;
  }
  const perform = (event: TouchEvent): void => {
    h = event.changedTouches[0].clientX;
    v = event.changedTouches[0].clientY;
    !t && (Math.abs(h - x) > Math.abs(v - y)) ? (h - x) < 0 ? moveToLeft() : moveToRight() : ""
  }
  const setMostWantedOffsetTop = () => {
    setSectionTop(prev => {
      if (mostWanted.current && navLimit.current && prev.mostWanted != mostWanted.current?.offsetTop + navLimit.current?.offsetTop) {
        return { ...prev, mostWanted: mostWanted.current?.offsetTop + navLimit.current?.offsetTop }
      }
      else {
        return prev
      }
    })
  }
  const setNavLimit = () => {
    setSectionTop(prev => {
      if (prev.navLimit != navLimit.current?.offsetTop && navLimit.current) {
        return { ...prev, navLimit: navLimit.current?.offsetTop }
      }
      else {
        return prev
      }
    })
  }
  useEffect(() => {
    setNavLimit();
    window.matchMedia("(orientation:portrait)").addEventListener("change", setNavLimit);
    return () => {
      window.matchMedia("(orientation:portrait)").removeEventListener("change", setNavLimit);
    }
  }, [])
  useEffect(() => {
    window.matchMedia("(orientation:portrait)").addEventListener("change", () => setCount(0));
    return () => {
      window.matchMedia("(orientation:portrait)").removeEventListener("change", () => setCount(0));
    }
  }, [])
  useEffect(() => {
    setMostWantedOffsetTop();
    window.matchMedia("(orientation:portrait)").addEventListener("change", setMostWantedOffsetTop);
    return () => {
      window.matchMedia("(orientation:portrait)").removeEventListener("change", setMostWantedOffsetTop);
    }
  }, [])
  return (
    <div ref={navLimit} className="  relative overflow-hidden ">
      <img className="absolute w-full h-full left-0 top-0 z-10 " src="/assets/imgs/white.png" alt="" />
      <img className="absolute -top-30 left-0 z-20   " src="/assets/imgs/right.png" alt="" />
      <img className=" absolute bottom-0 left-0  z-20  " src="/assets/imgs/right.png" alt="" />
      <img className=" absolute -top-20 right-0  z-20 " src="/assets/imgs/left.png" alt="" />
      <img className=" absolute -top-20 right-0  z-20 " src="/assets/imgs/plant1.png" alt="" />
      <img className=" absolute bottom-20 left-[60px]  z-20 " src="/assets/imgs/plant2.png" alt="" />
      <img className=" absolute top-1/3 -translate-y-1/3 right-[60px]  z-20 " src="/assets/imgs/plant2.png" alt="" />
      <div className="  pt-[80px]  w-full  relative z-30  ">
        <div className=" mx-[20px] lg:mx-[60px] flex flex-col lg:flex-row  justify-between items-center gap-10  rounded-[20px] ">
          <div className="max-w-[300px]  bg-white grow  p-4 flex justify-center text-red-500 items-center gap-4 text-[30px] h-[72px] rounded-[20px] shadow-[0px_8px_20px_0px_#00000040] ">
            <p> {localStorage.getItem("lang") == "ar" ? "شاورما" : "Shawarma"} </p>
            <img src="/assets/imgs/shawrma.png" alt="" />
          </div>
          <div className="max-w-[300px] bg-white grow p-4 flex justify-center items-center gap-4 text-[30px] h-[72px] rounded-[20px] shadow-[0px_8px_20px_0px_#00000040] ">
            <p>{localStorage.getItem("lang") == "ar" ? "بروستد " : "Fried Chicken"}</p>
            <img src="/assets/imgs/brosted.png" alt="" />
          </div>
          <div className="max-w-[300px] bg-white grow p-4 flex justify-center items-center gap-4 text-[30px] text-green-600 h-[72px] rounded-[20px] shadow-[0px_8px_20px_0px_#00000040] ">
            <p>{localStorage.getItem("lang") == "ar" ? "سناك " : "Snacks"}</p>
            <img src="/assets/imgs/snack.png" alt="" />
          </div>
        </div>
        <CartIcon />
        <div className=" mt-[100px] pb-4 ">
          <h1 ref={mostWanted} className=" mx-[20px] lg:mx-[60px] text-[40px] font-semibold text-red-500 text-center mb-6 "  > {localStorage.getItem("lang") == "ar" ? "الاصناف الاكثر طلبا" : "Most Wanted Items"} </h1>
          <div onTouchStart={itIsTouch} onTouchMove={itIsMove} onTouchEnd={perform} className=" min-h-[600px] w-full flex   justify-start items-center  gap-10 overflow-hidden  px-[20px] lg:px-[60px] ">
            {
              [...foodMenu].filter((food) => {
                if (food.popular)
                  return true;
              }).map((meal, index) => {
                return (
                  <div style={{ transform: `translateX(-${count * 100}%)`, right: `${(index + 1) == count ? count * 40 + 60 : count * 40}px` }} key={meal.id} className=" duration-1000 relative w-full lg:w-[calc((100%-80px)/3)] rounded-[48px]  shrink-0 ">
                    <Card foodImage={meal.image} foodName={{ nameAr: meal.nameAr, nameEn: meal.nameEn }} id={meal.id} price={meal.price} />
                  </div>
                )
              })
            }
          </div>
          <div className="flex justify-center items-center">
            <button className="p-[20px] rounded-full bg-black cursor-pointer  text-white text-[20px] hover:scale-105 duration-200 " onClick={moveToLeft} ><MdKeyboardDoubleArrowLeft /></button>
            <button className="p-[20px] ml-4 rounded-full bg-black cursor-pointer  text-white text-[20px] hover:scale-105 duration-200 " onClick={moveToRight} ><MdKeyboardDoubleArrowRight /></button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default MostWanted
