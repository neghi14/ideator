import AboutSection from "./components/About"
import ContactSection from "./components/Contact"
import FooterSection from "./components/Footer"
import HeroSection from "./components/Hero"
import ServiceSection from "./components/Service"

function App() {
  return (
    <>
      <div className='container grid grid-cols-12 gap-x-2'>
        <HeroSection />
        <AboutSection />
        <ServiceSection />
        <ContactSection />
        <FooterSection />
      </div>
    </>
  )
}

export default App
