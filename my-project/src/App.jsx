import { Abouth } from "./components/Abouth"
import { Destination } from "./components/Destination"
import { Foother } from "./components/Foother"
import { Header } from "./components/Header"
import { Home } from "./components/Home"
import { Package } from "./components/Package"
import { Rate } from "./components/Rate"
import { Tour } from "./components/Tour"

function App() {

  return (
    <div className="font-Inter">
    <Header/>
    <Home/>
    <Abouth />
    <Tour/>
    <Package/>
    <Rate/>
    <Destination/>
    <Foother/>
   </div>
  )
}

export default App 
