import { Menu , X} from "lucide-react"
import { useState } from "react"

const Navbar = () => {
  const [open,setOpen] = useState(false)

  const HandleChange = ()=>{
    setOpen(prev =>!prev)
  }
  return (
    <div className='nav container'>
      <div className="logo"><h1>SQ</h1></div>
      <div className="middle">
        <ul>
           <li><a href="#home">Home</a></li>
            <li><a href="#about">About</a></li>
            <li><a href="#services">Services</a></li>
        </ul>
      </div>
      <div className="end">
        <div className='btn nav-btn'>
                <a href="#contact">Contact</a>
        </div>
        <div className="menu" onClick={HandleChange}>{open ? <X /> : <Menu/>}</div>

        {open ? (<div className={`mobile-menu ${open ? "open" : ''}`}>
          <ul>
            <li><a href="#home">Home</a></li>
            <li><a href="#about">About</a></li>
            <li><a href="#services">Services</a></li>
        </ul>
        <div className='btn'>
        <a href="#contact">Contact</a>
        </div>
        </div>) : <></>}
        </div>
    </div>
  )
}

export default Navbar
