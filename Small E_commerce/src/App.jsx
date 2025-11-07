import React from "react"
import Header from "./Component/header"
import Home from "./Component/Home"
import Products from "./Component/Products"
import Products2 from "./Component/Products"
import About from "./Component/About"
import Contact from "./Component/Contact"
import LastThing from "./Component/LastThing"

function App() {

  return (
    <>
    <Header/>
    <div className="my-10">
      <Home/>
      <div className="my-10">
        <Products />
      </div>
      <Products2/>
      <div className="my-10">
        <About/>
      </div>
      <div className="my-10">
        <Contact/>
      </div >
      <div className="my-10">
        <LastThing/>
      </div>
    </div>
    </>
  )
}

export default App
