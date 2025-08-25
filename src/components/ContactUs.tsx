import { useContext, useEffect, useRef } from "react";
import { OffsetTop } from "../App";

const ContactUs = () => {
  console.log("contact")
  const offsetTop = useContext(OffsetTop);
  const { setSectionTop } = offsetTop ? offsetTop : { setSectionTop: () => { } };
  const contactUs = useRef<HTMLHeadingElement | null>(null);
  const firstDiv = useRef<HTMLDivElement | null>(null);
  const secondDiv = useRef<HTMLDivElement | null>(null);
  const originalDiv = useRef<HTMLDivElement | null>(null);
  const setContactUsOffsetTop = () => {
    setSectionTop(prev => {
      if (contactUs.current && firstDiv.current && secondDiv.current && originalDiv.current && prev.contactUs != (contactUs.current.offsetTop + secondDiv.current.offsetTop + firstDiv.current.offsetTop + originalDiv.current.offsetTop)) {
        return { ...prev, contactUs: contactUs.current?.offsetTop + secondDiv.current.offsetTop + firstDiv.current.offsetTop + originalDiv.current.offsetTop }
      }
      else {
        return prev
      }
    })
  }
  useEffect(() => {
    setContactUsOffsetTop();
    window.matchMedia("(orientation:portrait)").addEventListener("change", setContactUsOffsetTop);
    return () => {
      window.matchMedia("(orientation:portrait)").removeEventListener("change", setContactUsOffsetTop);
    }
  }, [])
  return (
    <div ref={originalDiv} className=" relative overflow-hidden ">
      <img className="absolute w-full h-full left-0 top-0 z-10 " src="/assets/imgs/white.png" alt="" />
      <img className="absolute top-1/2 -translate-y-1/2 -right-20 -z-10   " src="/assets/imgs/special.png" alt="" />
      <img className=" absolute bottom-60 -translate-y-full left-0  -z-10  " src="/assets/imgs/special.png" alt="" />
      <img className=" absolute -top-50 left-0  -z-10 " src="/assets/imgs/special.png" alt="" />
      <img className=" absolute bottom-100 left-0 -translate-y-full  z-20 " src="/assets/imgs/zaafran.png" alt="" />
      <img className=" absolute top-100 -right-30  z-20 " src="/assets/imgs/plant2.png" alt="" />
      <img className=" absolute bottom-100  right-0  z-20 " src="/assets/imgs/plant2.png" alt="" />
      <div ref={firstDiv} className=" pt-32 relative z-30 px-[20px] lg:px-[60px] ">
        <div ref={secondDiv} className=" min-h-[1000px] w-full mt-20 mb-40 relative ">
          <div className=" min-h-[600px] w-full bg-white rounded-[30px] p-8 lg:p-20 ">
            <h1 ref={contactUs} className=" mb-10 text-[40px] text-red-500 font-semibold text-center "> {localStorage.getItem("lang") == "ar" ? "تواصل معنا" : "ContactUs"} </h1>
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
          <iframe className=" lg:absolute lg:z-30 w-full lg:w-[calc(100%-120px)] mt-8 lg:mt-0  min-h-[470px] lg:bottom-0  lg:left-1/2 lg:-translate-x-1/2 rounded-[30px] " src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3609.100738837131!2d55.26208787489172!3d25.23353173022905!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3e5f4251d161b52b%3A0x2847621d5676560a!2sJumeira%20St%20-%20Dubai%20-%20United%20Arab%20Emirates!5e0!3m2!1sen!2s!4v1756077001568!5m2!1sen!2s" width="600" height="450" loading="lazy" ></iframe>
        </div>
        <h1 className=" mb-10 text-[40px] text-red-500 font-semibold text-center "> {localStorage.getItem("lang") == "ar" ? "معرض الصور" : "Gallery"} </h1>
        <div className=" w-full grid lg:grid-cols-3 lg:grid-rows-4 justify-center content-center mb-10  ">
          <img className=" rounded-[10px] w-full object-cover h-full row-start-1 col-start-1 row-end-3 col-end-4 " src="/assets/imgs/img1.png" alt="" />
          <img className=" rounded-[10px] w-full object-cover h-full row-start-3 col-start-1 row-end-4 col-end-2 " src="/assets/imgs/img2.png" alt="" />
          <img className=" rounded-[10px] w-full object-cover h-full row-start-3 col-start-2 row-end-5 col-end-3 " src="/assets/imgs/img3.png" alt="" />
          <img className=" rounded-[10px] w-full object-cover h-full row-start-3 col-start-3 row-end-4 col-end-4 " src="/assets/imgs/img4.png" alt="" />
          <img className=" rounded-[10px] w-full object-cover h-full row-start-4 col-start-1 row-end-5 col-end-2 " src="/assets/imgs/img5.png" alt="" />
          <img className=" rounded-[10px] w-full object-cover h-full row-start-4 col-start-3 row-end-5 col-end-4 " src="/assets/imgs/img6.png" alt="" />
        </div>
      </div>
    </div>
  )
}

export default ContactUs
