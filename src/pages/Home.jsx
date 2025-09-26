import Hero from "../components/sections/HeroSections/Hero/Hero";
import Advantages from "../components/sections/HeroSections/Advantages/Advantages";
import Exploring from "../components/sections/HeroSections/Exploring/Exploring";
import Recomendations from "../components/sections/Recomendations/Recomendations";
import Sellers from "../components/sections/Sellers/Sellers";
import Specials from '../components/sections/Specials/Specials';

const Home = () => {
  return (
    <>
      <Hero />
      <Advantages />
      <Exploring />
      <Recomendations />
      <Sellers />
      <Specials />
    </>
  )
}

export default Home;
