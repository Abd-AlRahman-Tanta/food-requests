import { useContext, useEffect, useRef, useState, type TouchEvent } from "react";
import { FaCheck } from "react-icons/fa";
import { IoIosInformationCircleOutline } from "react-icons/io";
import { MdKeyboardDoubleArrowLeft, MdKeyboardDoubleArrowRight } from "react-icons/md";
import { Link, useNavigate, useParams } from "react-router-dom";
import { foodMenu, type CartInterface } from "..";
import { Lang, Render } from "../App";
import Card from "../components/Card";

const ProductInfo = () => {
  console.log("product")
  const lang = useContext(Lang);
  const render = useContext(Render);
  const navigate = useNavigate();
  const { id } = useParams();
  const meal = [...foodMenu].find((request) => request.id.toString() == id);
  const leng = useRef<number>(foodMenu.filter(food => food.categoryEn == meal?.categoryEn).length);
  const [count, setCount] = useState<number>(0);
  let t: boolean = false;
  let x: number = 0;
  let h: number = 0;
  let y: number = 0;
  let v: number = 0;
  const input = useRef<HTMLInputElement | null>(null);
  const [done, setDone] = useState<boolean>(false);
  const addNotes = () => {
    if (input.current?.value == "")
      return;
    let cartArray: Array<CartInterface> = JSON.parse(`${localStorage.getItem("cart")}`);
    meal && input.current && cartArray.push({ notes: input.current.value, id: id ? parseInt(id) : 0, food: { foodAr: meal.nameAr, foodEn: meal.nameEn }, mount: 1, price: meal.price });
    localStorage.setItem("cart", JSON.stringify(cartArray));
    if (input.current)
      input.current.value = "";
    render?.setRender(!render.render)
    setDone(true);
    setTimeout(() => {
      setDone(false);
    }, 1000);

  }
  const editToCart = () => {
    if (input.current?.value == "")
      return;
    let cartArray: Array<CartInterface> = JSON.parse(`${localStorage.getItem("cart")}`);
    cartArray = cartArray.map((cart) => {
      if (cart.id.toString() == id)
        return (
          { ...cart, notes: input.current && input.current.value != "" ? input.current.value : cart.notes }
        )
      else
        return ({ ...cart })
    });
    localStorage.setItem("cart", JSON.stringify(cartArray));
    if (input.current)
      input.current.value = "";
    render?.setRender(!render.render)
    setDone(true);
    setTimeout(() => {
      setDone(false);
    }, 1000);

  }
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
  useEffect(() => {
    window.scrollTo({ top: 0 })
  }, [meal])

  useEffect(() => {
    window.matchMedia("(orientation:portrait)").addEventListener("change", () => setCount(0));
    return () => {
      window.matchMedia("(orientation:portrait)").removeEventListener("change", () => setCount(0));
    }
  }, [])
  return (
    <div className=" min-h-screen overflow-hidden ">
      <div className="relative min-h-[1000px] w-full">
        <Link to="/cart" className={` absolute w-fit bottom-10 left-5  lg:bottom-20 lg:left-10 z-40 `}>
          <div className=" w-[100px] h-[100px] flex justify-center items-center bg-red-500 rounded-full relative ">
            <img src="/assets/imgs/cart.png" alt="" />
            <p className=" font-semibold w-[30px] h-[30px] flex justify-center items-center rounded-full bg-[#F9F9F9] absolute -top-1 -right-1 text-black text-[12px] ">{JSON.parse(`${localStorage.getItem("cart")}`).length}</p>
          </div>
        </Link>
        <img className="w-full h-full absolute top-0 left-0 z-10  object-cover" src="/assets/imgs/hero2.png" alt="" />
        <div className=" lg:w-[calc(100%-120px)] w-[calc(100%-40px)] absolute top-1/2 left-1/2 -translate-y-1/2 -translate-x-1/2 z-20 flex flex-col  justify-center items-center gap-10 bg-white rounded-[30px] shadow-[0px_8px_20px_0px_#00000040] p-6  ">
          <div className="flex flex-col lg:flex-row justify-between items-center gap-10">
            <h1 className=" text-center text-[45px] font-semibold text-red-500  "> {localStorage.getItem("lang") == "ar" ? `${meal?.nameAr}` : `${meal?.nameEn}`} </h1>
            <p className=" text-green-500 text-[26px] font-medium "> {meal?.price} AED</p>
          </div>
          <div className={` flex ${localStorage.getItem("lang") == "ar" ? "lg:flex-row-reverse flex-wrap" : "lg:flex-row flex-wrap"} justify-center items-center gap-1 `}>
            {
              localStorage.getItem("lang") == "ar" ? meal?.ingredientsAr.map((descrip, index) => {
                return (
                  <p className="text-[28px]" key={index}> {descrip} {meal?.ingredientsAr.length && index != meal?.ingredientsAr.length - 1 && "-"} </p>
                )
              }) : meal?.ingredientsEn.map((descrip, index) => {
                return (
                  <p className="text-[28px]" key={index}>{descrip} {meal?.ingredientsEn.length && index != meal.ingredientsEn.length - 1 && "-"} </p>
                )
              })
            }
          </div>
          <div className=" w-full flex flex-col lg:flex-row justify-between items-center lg:items-end  gap-10 ">
            {
              !done && JSON.parse(`${localStorage.getItem("cart")}`).find((request: CartInterface) => request.id.toString() == id) == undefined && <button onClick={addNotes} className={` py-[8px] px-[16px] bg-black text-white  rounded-[30px] cursor-pointer `}> {localStorage.getItem("lang") == "ar" ? "أضف الى السلة" : "Add to Cart"} </button>
            }
            {
              !done && JSON.parse(`${localStorage.getItem("cart")}`).find((request: CartInterface) => request.id.toString() == id) != undefined && <button onClick={editToCart} className={` py-[8px] px-[16px] bg-orange-400 text-white  rounded-[30px] cursor-pointer `}> {localStorage.getItem("lang") == "ar" ? "تعديل الملاحظات" : "Edit Notes"} </button>
            }
            {
              done && <p className={`flex flex-col justify-center items-center gap-2 py-[8px] px-[16px] bg-green-500 text-white  rounded-[30px]  `}> {localStorage.getItem("lang") == "ar" ? "تمت العملية بنجاح" : "Done!"} <span><FaCheck /></span> </p>
            }
            <div className="  w-full flex flex-col justify-center lg:items-end items-center gap-2 ">
              <label className=" text-[26px] " htmlFor="note">{localStorage.getItem("lang") == "ar" ? "ملاحظات" : "Notes"}</label>
              <input ref={input} className=" pl-8 h-[88px] w-full border-2 border-[#0000004D] " id="note" type="text" />
            </div>
          </div>
          <p className=" flex justify-center items-center gap-1.5 mx-auto "> {localStorage.getItem("lang") == "ar" ? "فرع مارينا فقط" : "Marina branch only"} <span><IoIosInformationCircleOutline /></span> </p>
        </div>
      </div>
      <div className=" pt-20 pb-4 relative ">
        <img className="absolute w-full h-full left-0 top-0 z-10 " src="/assets/imgs/white.png" alt="" />
        <img className="absolute -top-30 left-0 z-20   " src="/assets/imgs/right.png" alt="" />
        <img className=" absolute bottom-0 left-0  z-20  " src="/assets/imgs/right.png" alt="" />
        <img className=" absolute -top-20 right-0  z-20 " src="/assets/imgs/left.png" alt="" />
        <img className=" absolute -top-20 right-0  z-20 " src="/assets/imgs/plant1.png" alt="" />
        <img className=" absolute bottom-20 left-[60px]  z-20 " src="/assets/imgs/plant2.png" alt="" />
        <img className=" absolute top-1/3 -translate-y-1/3 right-[60px]  z-20 " src="/assets/imgs/plant2.png" alt="" />
        <div className="relative z-30 ">
          <h1 className=" mx-[20px] lg:mx-[60px] text-[40px] font-semibold text-green-700 text-center mb-6 "  > {localStorage.getItem("lang") == "ar" ? "أصناف مشابهة" : "Similar Types"} </h1>
          <div onTouchStart={itIsTouch} onTouchMove={itIsMove} onTouchEnd={perform} className=" min-h-[600px] w-full flex   justify-start items-center  gap-10 overflow-hidden  px-[20px] lg:px-[60px] ">
            {
              [...foodMenu].filter((food) => {
                if (food.categoryEn == meal?.categoryEn)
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
          <button onClick={() => navigate("/")} className=" bg-green-700 text-white rounded-[8px] cursor-pointer h-[48px] w-[220px] flex justify-center items-center text-[20px] font-medium my-6 mx-auto "> {localStorage.getItem("lang") == "ar" ? "عودة للصفحة الرئيسية" : "Back To Home Page"} </button>
          <div className=" lg:mx-[60px] mx-[20px] bg-transparent rounded-[30px] p-8 lg:p-20 ">
            <h1 className=" mb-10 text-[40px] text-red-500 font-semibold text-center "> {localStorage.getItem("lang") == "ar" ? "تواصل معنا" : "ContactUs"} </h1>
            <div className=" flex flex-col lg:flex-row justify-center items-center gap-4 w-full" >
              <div className="bg-white text-black left w-full lg:w-1/2 min-h-[240px] rounded-[20px] shadow-[0px_8px_20px_0px_#00000040] flex flex-col justify-center items-center p-4 gap-4  ">
                <p className=" text-[30px] font-medium "> {localStorage.getItem("lang") == "ar" ? "مارينا" : "Marina"} </p>
                <p className=" text-center text-[28px]  flex flex-col sm:flex-row justify-start items-center gap-2 "> <span><img src="/assets/imgs/phone.png" alt="" /></span> +971 4 243956 </p>
                <p className=" text-center text-[28px]  flex flex-col sm:flex-row justify-start items-center gap-2 "> <span><img src="/assets/imgs/phone.png" alt="" /></span> +971 56 3773206 </p>
              </div>
              <div className="bg-black text-white right w-full lg:w-1/2 min-h-[240px] rounded-[20px] shadow-[0px_8px_20px_0px_#00000040] flex flex-col justify-center items-center p-4 gap-4 ">
                <p className=" text-[30px] font-medium "> {localStorage.getItem("lang") == "ar" ? "جميرة" : "Jumeira"} </p>
                <p className=" text-center text-[28px]  flex flex-col sm:flex-row justify-start items-center gap-2 "> <span><img src="/assets/imgs/phone.png" alt="" /></span> +971 4 3960610 </p>
                <p className=" text-center  text-[28px] flex flex-col sm:flex-row justify-start items-center gap-2 "> <span><img src="/assets/imgs/phone.png" alt="" /></span> +971 50 4402850 </p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <p className="hidden">{lang?.ar}</p>
    </div>
  )
}

export default ProductInfo










