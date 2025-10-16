import { FeatureSection } from "./components/FeatureSection/FeatureSection"
import { Footer } from "./components/Footer"
import { HeroSection } from "./components/HeroSection"
import { NavBar } from "./components/NavBar"

function App() {
  

  return (
    <div className="flex flex-col justify-center items-center">
      <NavBar/>
      <HeroSection />
      <FeatureSection />
      <Footer />
    </div>
  )
}

export default App
