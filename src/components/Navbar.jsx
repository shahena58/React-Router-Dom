
// export default function Navbar() {
//   return (
//     <nav>
//         <ul>
//             <li> <a href= "/" >Home</a> </li>
//             <li> <a href= "/about" >About</a> </li>
//             <li> <a href= "/services" >Services</a> </li>
//         </ul>
//     </nav>
//   )
// }


// import {Link } from "react-router-dom"
// export default function Navbar() {
//   return (
//     <nav>
//         <ul>
//             <li><Link to ="/" >Home</Link></li>
//             <li><Link to ="/about" >About</Link></li>
//             <li><Link to ="/services" >services</Link></li>
//         </ul>
//     </nav>
//   )
// }


import {NavLink} from "react-router-dom"
export default function Navbar() {
  return (
    <nav>
        <ul>
            <li>
                <NavLink to = "/"
                 style = {({isActive}) =>({
                    color: isActive? "red": "black"
                 })}
                  >Home</NavLink>
            </li>
            <li>
                <NavLink to = "/about"
                 style = {({isActive}) =>({
                    color: isActive? "red": "black"
                 })}
                  >About</NavLink>
            </li>
            <li>
                <NavLink to = "/services"
                 style = {({isActive}) =>({
                    color: isActive? "red": "black"
                 })}
                  >Services</NavLink>
            </li>
            <li>
                <NavLink to = "/posts/js" // akhane js jayga je name dibe ta dynimic hishabe nibe js jayga react dile o ai page dekhabe
                 style = {({isActive}) =>({
                    color: isActive? "red": "black"
                 })}
                  >posts</NavLink> 
            </li>
        </ul>
    </nav>
  )
}
