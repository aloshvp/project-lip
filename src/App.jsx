import './App.css'
import Footer from './components/Footer'
import FooterForm from './components/FooterForm'
import ProjectCosmetics from './components/ProjectCosmetics'
import Discover from './components/Discover'
import PlumpingKits from './components/PlumpingKits'
import Featured from './components/Featured'
import Banner from './components/Banner'
import Shop from './components/Shop'

function App() {

  return (
    <>
      <Banner />
      <Shop />
      <Featured />
      <PlumpingKits />
      <Discover />
      <ProjectCosmetics />
      <FooterForm />
      <Footer />
    </>
  )
}

export default App
