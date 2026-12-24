/* eslint-disable react-hooks/exhaustive-deps */
import { useMemo, useState } from "react";

export default function Task3UseMemo(){
    const products = [
        {id:1, name:"Tea", price:40},
        {id:2, name:"Coffee", price:80},
        {id:3, name:"Biscuits", price:60},
    ];
    const [order, setOrder] = useState('asc');

    const sorted = useMemo(() => {
        console.log('Sorting...');
        return [...products].sort((a, b) => 
        order === 'asc' ? a.price - b.price : b.price - a.price
        );
    }, [order]);
    return (<>
        <h1>Task 3 UseMemo</h1>
        <h2>List of products</h2>
        <button onClick={()=>setOrder('asc')}>By ascending</button>
        <button onClick={()=>setOrder('des')}>By descending</button>
        {sorted && sorted.map((el)=><p>{el.id}. {el.name} - {el.price}$</p>)}
    </>);
}