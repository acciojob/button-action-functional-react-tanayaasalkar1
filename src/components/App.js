import React from 'react';
import { useState } from 'react'

function App() {
 const [show, setShow] = useState(false)

 function handleShow() {
  setShow(!show)
 }
  return (
    <div>
      <button id="click" onClick={handleShow}>Click</button><br/>
  {show ? <p id="para">Hello, I've learnt to use the full-stack evaluation tool. This makes me so happy.</p>:null}
    </div>
  )
}

export default App
