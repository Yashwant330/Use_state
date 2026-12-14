import React, { useState } from 'react'

const App = () => {
   console.log("app rendering...");

  

   let [count,setCount]=useState(0);
   

  return (
    <div className='h-screen flex flex-col justify-center items-center'>
      <h1 className='text-3xl'>Count is {count}</h1>

<button onClick={()=>{
  setCount(count+1);
  
}}
 className='px-6 py-2 bg-blue-700 text-white rounded-lg hover:bg-blue-800'>
  Click Me
</button>    </div>
  )
}

export default App
