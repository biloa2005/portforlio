import HOME from "./components/HOME"
import NAVBAR from "./components/NAVBAR"
import About from "./components/About"
import Projects from "./components/Projects"
import Experiences from "./components/Experiences"
import Footer from "./components/Footer"
function App() {
 
  return (
   <div>
          <div className="p-5 md:px-[15%]">
            <NAVBAR/>
            <HOME/>
          </div>
          <div>
          <About/>
       </div>
       <div className="p-5 md:px-[15%]">
        <Experiences/>
        <Projects/>
        </div>
        <Footer/>
    </div>
  )
}

export default App
