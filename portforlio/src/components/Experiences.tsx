import Title from "./Title"
import imgCSS from "../assets/imglogo/css.png"
import imgHTML from "../assets/imglogo/html.png"
import imgREACT from "../assets/imglogo/react.png"
import imgNODE from "../assets/imglogo/node.png"
import imgNEXT from "../assets/imglogo/next.png"
import imgTYPE from "../assets/imglogo/type.png"
import imgPRISM from "../assets/imglogo/prisma.png"
import imgJS from "../assets/imglogo/js.png"
import imgTAILWIND from "../assets/imglogo/tailwind.jpg"

import imggoogle from "../assets/imglogo/google.jpg"
import imgMETA from "../assets/imglogo/meta.jpg"
import imgAMAZON from "../assets/imglogo/amazon.png"

const skills=[
{
    id:1,
    name:"HTML",
    images:imgHTML
},
{id:2, name:"CSS", images:imgCSS},
{id:3, name:"JAVASRIPT", images:imgJS},
{id:4, name:"React", images:imgREACT},
{id:5, name:"Node JS", images:imgNODE},
{id:6, name:"Tailwind CSS", images:imgTAILWIND},
{id:7, name:"Type Script", images:imgTYPE},
{id:8, name:"Next JS", images:imgNEXT},
{id:9, name:"prisma", images:imgPRISM},
]


const experiences=[{id:1,role:"software Engineer",compagny:"Google",
    period:"sep 2022-present",description:["developpement de nouvelles fonctionnalitees pour Google Maps",
        "Optimisation des performances de l'application"],image: imggoogle

    },{id:2,role:"Fullstack Developper",compagny:"Meta",
    period:"jan 2021 - aout 2022",description:["creation d'une plates formes internes de collaboration  pour les equipes",
        "mise en places d'une architecture scalable et optimiser"],image: imgMETA},
        {id:3,role:"Frontend Developper",compagny:"AMAZON",
    period:"ma 2019 - dec 2020",description:["developpement developpement d'une interface utilisateurs d'AMAZON web services,",
        "Implementation des tests unitaires et EZE"],image: imgAMAZON}





]

const Experiences=()=>{
    return(
        <div>
<Title title="Experiences"/>
<div className="flex flex-col-reverse md:flex-row justify-center items-center" id="experiences">
    <div className="flex flex-wrap gap-4 justify-center items-center md:w-1/3 md:mt-0 mt-8">
        { skills.map((skill)=>(
            <div  key={skill.id} className="flex justify-center items-center  flex-col">
                <div className="w-24 h-24 p-2 rounded-full border-2 border-success">
                    <img src={skill.images} alt={skill.name}
                    className="object-cover rounded-full h-full w-full" />
                </div>
            <span className="mt-2 text-sm">{skill.name}</span>
    
            </div>
                    ))
           
        }
    </div>
    <div className="md:ml-4 flex-flex-col space-y-4" >
        {experiences.map((experience)=>(
            <div key={experience.id}
            className="flex flex-col bg-base-200 rounded -xl shadow-lg"
            >
                <div className="flex items-center">
  
                    <img src={experience.image} alt={experience.compagny} 
                    className="object-cover h-10 w-10"
                    />
                    <div className="ml-4">
                        <h1 className="text-xl text-success font-bold">
                        {experience.role}, {experience.compagny}
                        </h1>
                        <span className="text-sm">{experience.period}</span>
                    </div>
                </div>
                <ul className="list-disc ml-16 mt-2 ">
                    {experience.description.map((describe, index)=>(
                         <li key={index}>{describe}</li>
                    ))}
                </ul>
            </div>
        ))}
    </div>
</div>
        </div>
    )
}
export default Experiences