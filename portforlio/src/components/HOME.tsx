import {Mail} from "lucide-react"
import img from '../assets/img.jpg'
const HOME=()=>{
    return(
        <div className="flex flex-col-reverse md:flex-row justify-center items-center md:my-32 mx-10" id="home">
            <div className="flex flex-col ">
               <h1 className="text-5xl md:text-6xl font-bold text-center md:text-left mt-4 md:mt-0">
                Bonjour, <br /> je suis <span className="text-success">BILOA</span>
               </h1>
               <p className="my-4 text-md text-center md:text-left">
                Je suis un developpeur fullstack <br /> a la recherche d'experiences,
                utilisant React <br /> et Node js. Contactez-moi si vous avez besoin de mes service.

               </p>
               <a href="" className="btn btn-success md:w-fit"><Mail className="w-5 h-5"/>
               Contactez-moi
               </a>

            </div>
            <div className="md:ml-60">
                <img src={img} alt="" className="w-96 h-96 object-cover border-8 border-success shadow-xl"
                style={{
                    borderRadius:"30% 70% 70% 30%/67% 62% 38% 33%"
                  }  }/>
            </div>
        </div>
    )
}
export default HOME