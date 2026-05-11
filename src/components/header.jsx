import { useState } from "react"


export default function Header () {
    const [menuOpen , setMenuOpen] = useState(false)
    return(
        <>
        <section className="nav-class">
         <div className="nav-logo">
          <h2>Xurya</h2>
         </div>
         <ul className={`nav-list ${menuOpen ? "open" : ''}`}>
          <li>Home</li>
          <li>About Us</li>
          <li>Features</li>
          <li>Services</li>
          <li>Contact</li>
          <div className="cross-btn" onClick={() => setMenuOpen(!menuOpen)}>
           <i className="fas fa-times"></i>
          </div>
         </ul>
         <div className="nav-login">
          <a className="btn-cls">Log in</a>
          <a className="btn-cls green">Get in Touch</a>
         </div>
        <div className="hamburger" onClick={() => setMenuOpen(!menuOpen)}>
          ☰
        </div>
        </section>
        </>
    )
}