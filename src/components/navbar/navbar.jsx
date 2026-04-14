import img from '../../assets/logo.png'
import img2 from '../../assets/logo2.png'
import './navbar.css'


function Navbar(){
    return(
        <header>
            <img  className='img1' src={img} alt="" />
            <img className='img2' src={img2} alt="" />
         
        
        </header>
    )
}

export default Navbar