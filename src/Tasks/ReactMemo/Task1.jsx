import { useState } from "react";
import Profile from "./Profile";

export default function Task1(){
    const [count, setCount] = useState(0);
    return (<>
        <h1>Task 1 React.memo</h1>
        <h3>Count: {count}</h3>
        <button onClick={()=>setCount(count+1)}>Increase count</button><br />
        <Profile name="Anna" />
    </>);
}