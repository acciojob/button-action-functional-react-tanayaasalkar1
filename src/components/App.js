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
  {show ? <paragraph id="para">Hello, I've learnt to use the full-stack evaluation tool. This makes me so happy.</paragraph>:null}
    </div>
  )
}

export default App
