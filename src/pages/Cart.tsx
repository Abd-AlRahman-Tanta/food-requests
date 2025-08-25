import { useContext, useEffect, useState } from "react";
import { FaCheck } from "react-icons/fa";
import { FiShoppingCart } from "react-icons/fi";
import { MdErrorOutline } from "react-icons/md";
import { PiTelegramLogo } from "react-icons/pi";
import { RiDeleteBinLine } from "react-icons/ri";
import { useNavigate } from "react-router-dom";
import type { CartInterface } from "..";
import { Lang, Render } from "../App";

const Cart = () => {
  const navigate = useNavigate();
  const forceRender = useContext(Render);
  const { render, setRender } = forceRender ? forceRender : { render: false, setRender: () => { } };
  const [wait, setWait] = useState<string>("");
  const lang = useContext(Lang);
  let count: number = JSON.parse(`${localStorage.getItem("cart")}`).length;
  let total: number = 0;
  JSON.parse(`${localStorage.getItem("cart")}`).forEach((element: CartInterface) => {
    total = total + (element.price * element.mount);
  })
  useEffect(() => {
    window.scrollTo({ top: 0 })
  }, [])
  const increaseMount = (id: number) => {
    let arrayCart: Array<CartInterface> = JSON.parse(`${localStorage.getItem("cart")}`)
    arrayCart = arrayCart.map(request => {
      if (request.id == id)
        return { ...request, mount: request.mount + 1 }
      else
        return { ...request }
    });
    localStorage.setItem("cart", JSON.stringify(arrayCart));
    setRender(!render);
  }
  const decreaseMount = (id: number) => {
    let arrayCart: Array<CartInterface> = JSON.parse(`${localStorage.getItem("cart")}`)
    arrayCart = arrayCart.map(request => {
      if (request.id == id)
        return { ...request, mount: request.mount - 1 }
      else
        return { ...request }
    });
    localStorage.setItem("cart", JSON.stringify(arrayCart));
    setRender(!render);
  }
  const removeRequest = (id: number) => {
    let arrayCart: Array<CartInterface> = JSON.parse(`${localStorage.getItem("cart")}`)
    arrayCart = arrayCart.filter(request => {
      if (request.id != id)
        return { ...request }
    });
    localStorage.setItem("cart", JSON.stringify(arrayCart));
    setRender(!render);
  }
  async function sendRequest() {
    setWait("wait");
    let request: Array<CartInterface> = JSON.parse(`${localStorage.getItem("cart")}`)
    let text = ``;
    request.forEach((meal, index) => {
      text = text + `
        
        المطلوب رقم ${index + 1}
        الاكلة : ${meal.food.foodAr}
        الكمية : ${meal.mount}
        الملاحظات : ${meal.notes}
        السعر : ${meal.price}
      `
    })
    text = text + `
      
    السعر الكلي النهائي : ${total}
    `
    try {
      let response = await fetch("https://api.telegram.org/bot7444141584:AAGA-Aqc6FuE0UHN0KSYA4kCTdGhqfOd89g/sendMessage", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ chat_id: 1179511113, text: text }) })
      if (response.ok) {
        console.log(response)
        setWait("done")
        setTimeout(() => {
          localStorage.setItem("cart", JSON.stringify([]));
          navigate("/");
        }, 1000);
      }
      else {
        setWait("error");
        setTimeout(() => {
          setWait("");
        }, 2000)
      }
    }
    catch (error) {
      console.log(error);
      setWait("error");
      setTimeout(() => {
        setWait("");
      }, 2000)
    }
  }
  return (
    <div className=" min-h-screen relative overflow-hidden ">
      <div className="hidden"> {lang?.ar} </div>
      <img className="absolute w-full h-full left-0 top-0 z-10 " src="/assets/imgs/white.png" alt="" />
      <img className=" absolute bottom-0 left-0  z-20  " src="/assets/imgs/right.png" alt="" />
      <img className=" absolute bottom-0 left-20  z-20 " src="/assets/imgs/left.png" alt="" />
      <img className="absolute bottom-0 left-0 -z-10   " src="/assets/imgs/special.png" alt="" />
      <div className="relative z-30 pt-[200px] px-[20px] lg:px-[60px]  ">
        <div className=" bg-white w-full  mb-6 lg:p-[60px] p-[20px] " dir={`${localStorage.getItem("lang") == "ar" ? "rtl" : "ltr"}`}>
          <h1 className=" flex justify-start mb-10 items-center gap-2 text-green-600 "> <span className=" text-[40px] font-semibold ">{localStorage.getItem("lang") == "ar" ? "السلة" : "Cart"}</span> <FiShoppingCart className="text-[30px] relative top-1.5 " /> </h1>
          <div className=" w-full overflow-auto ">
            {
              count > 0 ? JSON.parse(`${localStorage.getItem("cart")}`).map((request: CartInterface) => {
                return (
                  <div className=" w-[600px] lg:w-full  my-20 grid grid-cols-4 justify-center content-center gap-10 justify-items-end items-center " key={request.id}>
                    <div className=" text-red-500 text-[32px] flex flex-col justify-center items-start gap-2 justify-self-start "> {localStorage.getItem("lang") == "ar" ? `${request.food.foodAr}` : `${request.food.foodEn}`} <span className=" text-[20px] text-[#BBBBBB] "> {request.notes} </span> </div>
                    <div className=" text-[24px] flex justify-center items-center gap-4 " >
                      <button onClick={() => { request.mount != 1 && decreaseMount(request.id) }} className=" w-[50px] h-[50px] rounded-full bg-[#F9F9F9] cursor-pointer flex justify-center items-center text-[20px] " >-</button>
                      {request.mount}
                      <button onClick={() => increaseMount(request.id)} className=" w-[50px] h-[50px] rounded-full bg-[#F9F9F9] cursor-pointer flex justify-center items-center text-[20px] " >+</button>
                    </div>
                    <div className=" text-[#22935F] text-[24px] "> {request.price} AED </div>
                    <div onClick={() => { removeRequest(request.id) }} className=" text-[40px] text-[#00000059] cursor-pointer "> {<RiDeleteBinLine />} </div>
                  </div>
                )
              }) : localStorage.getItem("lang") == "ar" ? "لا يوجد طلبات" : "No Requests Yet!"
            }
          </div>
        </div>
        {
          count > 0 && <div className={` p-[20px]  bg-white my-6 flex ${localStorage.getItem("lang") == "ar" ? " lg:flex-row flex-col" : " flex-col lg:flex-row-reverse  "} justify-center items-center min-h-[96px] w-full rounded-[16px] `}>
            {wait == "error" && <p className=" px-4 w-full py-6 grow flex justify-center items-center gap-2 bg-red-500 text-white text-[30px] rounded-[16px] "> {localStorage.getItem("lang") == "ar" ? "حدث خطأ ما!" : "Error!"} <span><MdErrorOutline /></span> </p>}
            {wait == "done" && <p className=" px-4 w-full py-6 grow flex justify-center items-center gap-2 bg-[#22935F] text-white text-[30px] rounded-[16px] "> {localStorage.getItem("lang") == "ar" ? "تمت العملية بنجاح!!!" : "Done Successfully!"} <span><FaCheck /></span> </p>}
            {wait == "wait" && <p className=" px-4 w-full py-6 grow flex justify-center items-center gap-2 bg-[#22935F] text-white text-[30px] rounded-[16px] "> {localStorage.getItem("lang") == "ar" ? "انتظر" : "Loading"} <span className=" w-[30px] h-[30px] rounded-full bg-transparent border-2 border-y-transparent border-x-white animate-spin"></span> </p>}
            {wait == "" && <button onClick={sendRequest} className=" cursor-pointer px-4 w-full py-6 grow flex justify-center items-center gap-2 bg-blue-600  text-white text-[30px] rounded-[16px] ">
              {localStorage.getItem("lang") == "ar" ? "اطلب الأن" : "Request Now"}
              <span><PiTelegramLogo /></span>
            </button>}
            <div className={` my-4 lg:my-0 h-full rounded-[16px] bg-white flex flex-col lg:px-[70px] justify-center ${localStorage.getItem("lang") == "ar" ? " items-center lg:items-end" : " items-center lg:items-start"}  gap-3  `}>
              <p className=" text-[24px] font-medium "> {localStorage.getItem("lang") == "ar" ? "المجموع (السعر غير متضمن الضريبة والتوصيل)" : "Total (price does not include tax and delivery)"} </p>
              <p className=" text-[#22935F] text-[24px]  "> {total} AED </p>
            </div>
          </div>
        }
      </div>
    </div >
  )
}

export default Cart
