import Title from "./Title"
import img1 from "../assets/imglogo/img1.jpg"
import img2 from "../assets/imglogo/img2.jpg"
import img3 from "../assets/imglogo/img3.jpg"
import img4 from "../assets/imglogo/img4.jpg"
import img5 from "../assets/imglogo/img5.jpg"
import img6 from "../assets/imglogo/img6.jpg"
import{Video,Github} from "lucide-react"
const projets=[
    {id:1,
        title:"Gestionnaire de taches",
        description: 'Lorem ipsum dolor sit amet, consectetur adipisicing elit. Quo mollitia quasi reiciendiodio, nam, dolorum sequi assumenda voluptatum, dolor doloribus error ipsum voluptate architecto possimus',
        technologies:["React","Node.js","Taillwind CSS"],
        demoLink:"#",
        ropoLink:"#",
        image:img1,
        },
        {id:2,
        title:"Platesformes E-commerce",
        description: "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Quo mollitia quasi reiciendiodio, nam, dolorum sequi assumenda voluptatum, dolor doloribus error ipsum voluptate architecto possimus",
                technologies:["Next.js","TypeScript","Prisma"],
image:img2,
        demoLink:"#",
        ropoLink:"#",
        },
        {id:3,
        title:"Portforlio Interactif",
        description: "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Quo mollitia quasi reiciendiodio, nam, dolorum sequi assumenda voluptatum, dolor doloribus error ipsum voluptate architecto possimus",
        demoLink:"#",
                technologies:["HTML","CSS","JavaSript"],
         image:img3,
        ropoLink:"#",
        },
        {id:4,
        title:"Application de chat en temps reel",
        description: "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Quo mollitia quasi reiciendiodio, nam, dolorum sequi assumenda voluptatum, dolor doloribus error ipsum voluptate architecto possimus",
        demoLink:"#",
                technologies:["React","socket.io","express.js"],
            image:img4,
        ropoLink:"#",
        },
        {id:5,
        title:"Systemes de reservation de salle",
        description: "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Quo mollitia quasi reiciendiodio, nam, dolorum sequi assumenda voluptatum, dolor doloribus error ipsum voluptate architecto possimus",
        demoLink:"#",
                technologies:["Next.JS","MongoDB","Chakra UI"],
             image:img5,
        ropoLink:"#",
        },
        {id:6,
        title:"Analyseur de sentiment",
        description: "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Quo mollitia quasi reiciendiodio, nam, dolorum sequi assumenda voluptatum, dolor doloribus error ipsum voluptate architecto possimus",
        demoLink:"#",
         technologies:["Next.JS","MongoDB","Chakra UI"],
        ropoLink:"#",
        image:img6,
        }
]
const Projects=()=>{
    return(
        <div
        className="mt-10"
        >
        <Title title="Mes projets"/>
        <div className="grid md:grid-cols-3 gap-4" id="projet">
            {
                projets.map((projet)=>(
                    <div className="bg-base-300 p-5 h-fit rounded-xl shadow-lg" key={projet.id}>
                        <img src={projet.image} alt={projet.title}
                        className="w-full rounded-xl h-56 object-cover" />
                        <div>
                            <h1 className="my-2 font-bold">
                               {projet.title}
                            </h1>
                            <p className="text-sm">{projet.description}</p>
                        </div>
                        <div className="flex flex-wrap gap-2 my-3">
                            {projet.technologies.map((tech)=>(
                                <span className="badge badge-success badge-sm">
                                    {tech}
                                </span>
                            ))}
                        </div>
                        <div className="flex">
                         <a href={projet.demoLink} className="btn btn-success w-2/3">Demo
                            <Video className="w-4 "/>

                         </a>
                         <a href={projet.ropoLink} className="btn btn-neutral w-1/3 ml-2">
                            <Github className="w-4"/>

                         </a>
                                                 </div>
                    </div>
                                    ))
            }
        </div>
        </div>
    )
} 
export default Projects