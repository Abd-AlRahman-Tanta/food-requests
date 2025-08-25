import { memo, useContext } from "react";
import { IoMdCheckmark } from "react-icons/io";
import { Link } from "react-router-dom";
import type { CartInterface } from "..";
import { Render } from "../App";

const Card = ({ foodImage, price, foodName, id }: { foodImage: string, price: number, foodName: { nameAr: string, nameEn: string }, id: number }) => {
  const rendering = useContext(Render);
  const { render, setRender } = rendering ? rendering : { setRender: () => { }, render: false }
  const addToCart = (id: number, foodName: { nameAr: string, nameEn: string }) => {
    let arrayCart: Array<CartInterface> = JSON.parse(`${localStorage.getItem("cart")}`)
    arrayCart.push({ id: id, food: { foodEn: foodName.nameEn, foodAr: foodName.nameAr }, mount: 1, notes: "", price: price })
    localStorage.setItem("cart", JSON.stringify(arrayCart))
    setRender(!render)
  }
  return (
    <div className="w-full min-h-[480px]  bg-white rounded-[48px]  flex items-end  shadow-[0px_8px_20px_0px_#00000040] relative ">
      <img className=" absolute rounded-[48px] w-full h-full z-10  top-0 left-0  object-cover    " src={foodImage} alt="" />
      <div className=" relative z-20 rounded-[0_48px_48px_48px]   w-full  p-[16px] bg-white ">
        <div className=" flex justify-between items-center gap-6  ">
          <p className=" text-red-500 text-[22px] " > {price} ADE </p>
          <p className=" text-[#251F1D] text-[22px] font-medium " > {localStorage.getItem("lang") == "ar" ? `${foodName.nameAr}` : `${foodName.nameEn}`} </p>
        </div>
        <div className=" flex flex-col xl:flex-row justify-between items-center gap-6 mt-6  " >
          <button onClick={() => addToCart(id, foodName)} className={` ${JSON.parse(`${localStorage.getItem("cart")}`).find((requset: CartInterface) => requset.id == id) != undefined ? "hidden" : "block"} py-[8px] px-[16px] bg-black text-white  rounded-[30px] cursor-pointer `}> {localStorage.getItem("lang") == "ar" ? "اضف الى السلة" : "Add To Cart"}</button>
          <button className={` ${JSON.parse(`${localStorage.getItem("cart")}`).find((requset: CartInterface) => requset.id == id) != undefined ? "block" : "hidden"}  py-[8px] px-[16px] bg-green-600 text-white  flex flex-col justify-center items-center rounded-[30px]  `}> {localStorage.getItem("lang") == "ar" ? "تم الاضافة" : "Added"}<IoMdCheckmark /> </button>
          <Link className=" font-medium text-[14px] cursor-pointer " to={`/product/${id}`} > {localStorage.getItem("lang") == "ar" ? "المزيد" : "More"} </Link>
          <img src="/assets/imgs/stars.png" alt="" />
        </div>
      </div>
    </div>
  )
}

export default memo(Card)
