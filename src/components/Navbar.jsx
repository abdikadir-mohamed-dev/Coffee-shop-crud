import { NavLink } from "react-router-dom";

function Navbar() {
    const navStyles = ({ isActive }) => 
        isActive ? "text-yellow-300" : "hover:text-yellow-300 transition"
    return (

    <nav className="bg-stone-600 text-white p-5 flex justify-between items-center sticky top-0 z-50">

      <NavLink to="/" className={navStyles}>

        Home

      </NavLink>

      <NavLink to="/shop" className={navStyles} >

        Shop

      </NavLink>

      <NavLink to="/admin" className={navStyles}>

        Admin Portal

      </NavLink>

    </nav>

  )

}

export default Navbar