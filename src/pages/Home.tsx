import AboutUs from "../components/AboutUs"
import ContactUs from "../components/ContactUs"
import Hero from "../components/Hero"
import Menu from "../components/Menu"
import MostWanted from "../components/MostWanted"

const Home = () => {
  return (
    <div>
      <Hero />
      <MostWanted />
      <Menu />
      <AboutUs />
      <ContactUs />
    </div>
  )
}

export default Home
