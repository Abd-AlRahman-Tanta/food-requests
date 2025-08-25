import { Link } from "react-router-dom"

const CartIcon = () => {





  return (
    <Link to="/cart" className={` absolute w-fit top-[360px] lg:top-[220px]  right-[20px] lg:right-[60px] z-40 `}>
      <div className=" w-[100px] h-[100px] flex justify-center items-center bg-red-500 rounded-full relative ">
        <img src="/assets/imgs/cart.png" alt="" />
        <p className=" font-semibold w-[30px] h-[30px] flex justify-center items-center rounded-full bg-[#F9F9F9] absolute -top-1 -right-1 text-black text-[12px] ">{JSON.parse(`${localStorage.getItem("cart")}`).length}</p>
      </div>
    </Link>
  )
}

export default CartIcon
