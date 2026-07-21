import React, { useEffect, useState } from 'react'

const App = () => {
  const [flip, setFlip] = useState(true)
  useEffect(()=>{
    console.log("mount")
    return ()=>console.log("unmount")
  },[])
  return (
    <>
      <h1>{flip ? "true" : "false"}</h1>
      <button onClick={()=>setFlip(!flip)}>flip</button>
    </>
  )
}

export default App