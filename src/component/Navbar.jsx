import React from 'react'
import '../css/Navbar.css'

// const Navbar = () => {
//   return (
//     <nav style={styles.nav}>
//         <h2>MyAPP</h2>
//         <div>
//         <a href="#" style={styles.link}>Home</a>
//         <a href="#" style={styles.link}>About</a>
//         <a href="#" style={styles.link}>Contact</a>
//         </div>
//     </nav>
//   )
// }

// const styles = {
//     nav: {
//         display: 'flex',
//         justifyContent: 'space-between',
//         alignItems: 'center',
//         padding: '10px 20px',
//         backgroundColor: '#333',
//         color: '#fff'
//     },
//     link: {
//     color: "white",
//     textDecoration: "none",
//     marginLeft: "15px",
//     fontWeight: "500"
//   }

// }

// export default Navbar


function Navbar() {
  return (
    <nav>
      <h2>MyApp</h2>
      <div className="nav-links">
        <a href="#">Home</a>
        <a href="#">About</a>
        <a href="#">Contact</a>
      </div>
    </nav>
  )
}

export default Navbar