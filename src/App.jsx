import { useEffect, useState ,useRef } from 'react'
import './App.css'

function App() {
const [count , setCount ] = useState(0);
const [name , setName ] = useState("Ahmed");
const [products , setProducts] = useState([]);
useEffect(()=>{
  fetch('https://fakestoreapi.com/products')
  .then(response => response.json())
  .then((data) => setProducts(data))
  .catch((err) => console.error(err));
},[]); 
  


function increase(){
  setCount(count+1);
}   
function decrease(){
  setCount(count-1);
}
function reset(){
  setCount(0);
 
}
 /*function Change(){
    if(name==="Ahmed"){
      setName("Mohamed");
    }else{
      setName("Ahmed");
    }
  }*/



  const inputVal = useRef();
function Change(){
  console.log(inputVal.current.value);
  /*inputVal.current.focuas()*/
}
  return (
    <>
    <input type="text" ref={inputVal} />
<button onClick ={Change}>getData</button>

<div className='products'>
    {products.map((item)=>(


<div className='product-card'>
  <h1>{item.title}</h1>
  <img src={item.image} alt={item.description} />
  <p>{item.price}$</p>
</div>

    
    
    ))}
    </div>
    <p>{name}</p>
    <button onClick = {Change} >changename</button>
    <button onClick = {increase} >+</button>
    <button onClick = {decrease}>-</button>
    <button onClick = {reset}>reset</button>
    <p>{count}</p>
    </>
  )
}

export default App
