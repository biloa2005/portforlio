import {ShieldX  } from "lucide-react"
const NAVBAR=()=>{
    return(
        <div className="flex justify-center md:justify-between items-center p-4">
<a href="#"
className="flex items-center font-bold text-3xl md:text-xl"
>
    <ShieldX className="mr-2"/>
    
    BILOA<span className="text-success">DEV</span>
</a>

<ul 
className="hidden md:flex space-x-4">
<li>
    <a href="#home" 
    className="btn btn-sm btn-ghost"
    >
        Accueil
    </a>
</li>
<li>
    <a href="#about" 
    className="btn btn-sm btn-ghost"
    >
        A propos
    </a>
</li>
<li>
    <a href="#experiences" 
    className="btn btn-sm btn-ghost"
    >
        Mes experiences
    </a>
</li>
<li>
    <a href="#projet" 
    className="btn btn-sm btn-ghost"
    >
        Mes projets
    </a>
</li>

</ul>
        </div>
    )
}
export default NAVBAR