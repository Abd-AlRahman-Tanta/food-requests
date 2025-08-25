import { createContext, useState, type Dispatch, type SetStateAction } from "react";
import { Outlet } from "react-router-dom";
import type { SectionOffsetTop } from ".";
import Footer from "./components/Footer";
import Nav from "./components/Nav";

export const Lang = createContext<null | { ar: boolean, setAr: Dispatch<SetStateAction<boolean>> }>(null);
export const Render = createContext<{ render: boolean, setRender: Dispatch<SetStateAction<boolean>> } | null>(null);
export const OffsetTop = createContext<{ sectionTop: SectionOffsetTop, setSectionTop: Dispatch<SetStateAction<SectionOffsetTop>> } | null>(null);


const App = () => {
  const [render, setRender] = useState<boolean>(false);
  !JSON.parse(`${localStorage.getItem("cart")}`) && localStorage.setItem("cart", JSON.stringify([]));
  !localStorage.getItem("lang") && localStorage.setItem("lang", "en")
  const [ar, setAr] = useState<boolean>(false);
  const [sectionTop, setSectionTop] = useState<SectionOffsetTop>({ hero: 0, mostWanted: 0, menu: 0, aboutUs: 0, contactUs: 0, navLimit: 0 })
  return (
    <Lang.Provider value={{ ar, setAr }}>
      <Render.Provider value={{ render, setRender }}>
        <OffsetTop.Provider value={{ sectionTop, setSectionTop }}>
          <div>
            <Nav />
            <Outlet />
            <Footer />
          </div>
        </OffsetTop.Provider>
      </Render.Provider>
    </Lang.Provider>
  )
}

export default App
