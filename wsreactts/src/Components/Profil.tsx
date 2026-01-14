import React, { useState } from "react"

interface propsProfil{
    name : string, 
    age :number
}

const Profil : React.FC<propsProfil>=({name, age})=>{

    const [walid, setWalid] = useState<number>(0)

    return(
        <div>
            <h2>Profil</h2>

            <h3>My name is {name}, my age is {age}</h3>

            <input value={walid} type="number" onChange={(e)=> setWalid(+e.target.value)}/>
            <h3>{walid}</h3>
        </div>
    )
}

export default Profil