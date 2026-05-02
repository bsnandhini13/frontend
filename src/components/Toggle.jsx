import { useState } from "react";
import StudentCard from "./StudentCard";
function Toggle(){
    const[show,setShow]=useState(false);
    return(
        <div>
            <button onClick={()=>setShow(!show)}>{show? "hide student":"show student"}</button>
            {show&&<StudentCard name="ram" age={20} email="ram@gmail.com"/>}
        </div>

    );

}
export default Toggle;