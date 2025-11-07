import { BrowserRouter, Route, Routes,Routs } from "react-router-dom";
import Header from "./header";



import React from 'react'

const Fashion = () => {
  return (
    <div>
   <BrowserRouter>
<Routes>
  <Route path="/header" element={<Header/>} />
    
</Routes>
</BrowserRouter> 

  )
}

export default Fashion
