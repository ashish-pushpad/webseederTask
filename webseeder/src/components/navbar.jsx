import {useState,useEffect} from 'react';
import { Link } from 'react-router-dom';

function Navbar({isLogin}){
    const role= localStorage.getItem('role');
    const token=localStorage.getItem('token');
    const [navbar,setNavbar]=useState();
    const [isTogle,setIsTogle]=useState(true);
    const search=()=>{
        alert("Eyyyy Bhai Abhi yeh Nahi Hota Hai vese yeh ata bhi nahi hai");
    }
    
    const handleTogle=()=>{
        setIsTogle(!isTogle);
    }
   useEffect(()=>{   

        setNavbar(
            <nav class="navbar navbar-expand-lg bg-white navbar-light sticky-top p-0">
            <a href="index.html" class="navbar-brand d-flex align-items-center px-4 px-lg-5">
                <h2 class="m-0 text-primary">MameZone</h2>
            </a>
            <button onClick={handleTogle} className="navbar-toggler" type="button" data-toggle="collapse" data-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded={isTogle} aria-label="Toggle navigation">
             <span class="navbar-toggler-icon"></span>
            </button>

            <div className={`collapse navbar-collapse ${isTogle?'':'show'}` } id="navbarCollapse" >
                <div class="navbar-nav ms-auto p-4 p-lg-0">
                    <a href="/" class="nav-item nav-link active">Home</a>
                    <Link to="/" class="nav-item nav-link">Live Sale</Link>
                 
                    <a >  <Link to="/ragistration" class="nav-item nav-link">Sing Up</Link></a>
                </div>
               <Link to="/login" class="nav-item nav-link">   <button  class="btn btn-primary py-4 px-lg-5 d-none d-lg-block"> Login<i class="bi bi-search ms-3"></i></button></Link>
            </div>
        </nav>
        );

     

   },[isLogin,isTogle]);
    return(
        <>
     {navbar}
     </>
    
)
}

export default Navbar;