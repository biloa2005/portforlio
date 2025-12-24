import Title from "./Title"
import img from '../assets/img.jpg'

import { LetterText,CalendarSync, Paintbrush } from "lucide-react"
const aboutSections=[
  {id:1,
    title:"Developpeur Frontend",
    description:"Je suis un developpeur frontend avec une bonne experience.",
    icon:<LetterText className="text-success scale-150"/>
  },
  {id:2,
    title:"Developpeur Backend",
    description:"Je maitrise les bases du backend pour creer des APIs robuste.",
    icon:<CalendarSync className="text-success scale-150"/>
  },
  {id:3,
    title:"Passionne par l'UI/UX",
    description:"Creer des interfaces utilisateur actrayantes et fonctionnelles est ma priorites.",
    icon:<Paintbrush className="text-success scale-150"/>
  }
]
const About=()=>{
    return(
        <div className="bg-base-300 p-10 mb-10 md:mb-32" id="about">
              <Title title="A propos"/>
              <div className="md:h-screen flex justify-center items-center"> 
               <div className="hidden md:block">
                 <img src={img} alt="" className="w-96 h-150 object-cover rounded-xl "/>
               
               </div>
               <div className="md:ml-4 space-y-4 ">
                  {aboutSections.map((section)=>(
                    <div key={section.id}
                     className="flex flex-col md:flex-row items-center bg-base-100 p-5 rounded-xl md:w-96 shadow-xl"
                     >
                      <div className="mb-8 md:mb-0">
                        {section.icon}
                      </div>
                      <div className="md:ml-4 text-center md:text-left">
                      <h2 className="text-xl font-bold mb-1">
                        {section.title} 
                      </h2>
                      <p className="text-sm">{section.description}</p>
                      </div>
                    </div>
))}
               </div>
              </div>
        </div>
    )
}
export default About