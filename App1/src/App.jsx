import React from 'react'

import Homeclass from './Component/Homeclass';

export default function App() {
  let fname = "Anusha";
  let age = 21;
  return (
    <div>
      <h1>Welcome</h1>
      <Homeclass name = {fname} age = {age} />
      
    </div>
  )
}
