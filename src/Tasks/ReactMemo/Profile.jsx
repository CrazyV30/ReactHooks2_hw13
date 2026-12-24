import { useState } from "react";
import React from "react";

function Profile({name}){
    const [age,setAge] = useState(0);
    return (<>
        <h3>Age: {age}</h3>
        <button onClick={()=>setAge(age+1)}>Increase age</button>
        {console.log(name)}
    </>);
}
export default React.memo(Profile);