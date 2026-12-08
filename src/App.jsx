// import {BrowserRouter as Router, Route, Routes} from "react-router-dom"
// import About from "./components/About"
// import Home from "./components/Home"
// import Services from "./components/Services"
// import Navbar from "./components/Navbar"
// function App() {
//   return (
//     <>
//     <div>
//      <Router>
//         <Navbar />
//         <Routes>
//         <Route  path = "/" element= {<Home />}/>
//         <Route  path = "/about" element= {<About />}/>
//         <Route  path = "/services" element = {<Services />}/>
//         </Routes>
//      </Router>
//     </div>
//     </>
//   )
// }
// export default App

import {BrowserRouter, Routes, Route} from "react-router-dom"
import Home from "./components/Home"
import About from "./components/About"
import Services from "./components/Services"
import Navbar from "./components/Navbar"
import Posts from "./components/Posts"
import Error from "./components/Error"
export default function App() {
  return (
    <BrowserRouter>
    <Navbar />
    <Routes>
       <Route path="/"  element = {<Home />} />
       <Route path="/about"  element = {<About />} />
       <Route path="/services"  element = {<Services />} />
       <Route path="/posts/:shahena"  element = {<Posts nu = "25" na = "Rojina"/>} /> //[ (params = shahena/ anyname use kora jabe) dynimic url ne ] 
       <Route path = "*" element = {<Error />} />
    </Routes>
    </BrowserRouter>
  )
}
