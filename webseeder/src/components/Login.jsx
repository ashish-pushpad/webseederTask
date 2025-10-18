import { useState, useEffect, useRef } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
function Login({ setIsLogin }) {// {setIsLogin}=object
    const navigate = useNavigate();
    const [email, setEmail] = useState();
    const [password, setPassword] = useState();
    const [message, setMessage] = useState();
    const isError=useRef();
    const isDisable=useRef(false);
    function Login_user() {
        const login_data = { "email": email, "password": password }
        axios.post(`${import.meta.env.VITE_API_URL}login`,login_data,{withCredentials:true}).then((responce) => {
            setMessage("Login successfully");

            //console.log(responce);
            const user_data = responce.data.userdetails;
            localStorage.setItem("token", responce.data.token);
            localStorage.setItem("name", user_data.name);
            localStorage.setItem("email", user_data.email);
            localStorage.setItem("mobile", user_data.mobile);
            localStorage.setItem("address", user_data.address);
            localStorage.setItem("city", user_data.city);
            localStorage.setItem("gender", user_data.gender);
            localStorage.setItem("info", user_data.info);
            localStorage.setItem("role", user_data.role);
            if (localStorage.getItem('token') != null)
                setIsLogin(true);
            navigate("/user");

            setEmail("");
            setPassword("");
        }).catch((error) => {
            console.log(error)
            // console.log(error.responce)
            if (error.code === 'ERR_NETWORK') {
                // console.log(error);
                setMessage("Nerwork Error Try Again !!!");
                setEmail("");
                setPassword("");
            }
            else if (error.response.status === 404) {
                setMessage("Invalid Email Try again !!!");
                setEmail("");
                setPassword("");
            }
            else if (error.status === 400){
                setMessage("Plese Verify the email");
                isError.current.style.display='block';
                isDisable.current=true;
            }
            else if(error.status === 403){
                setMessage("Invalid Password Try again !!!");
                setEmail("");
                setPassword("");
            }
            else {
                // console.log(error);
                setMessage("Something Went Wrong Please Try Again Later");
                setEmail("");
                setPassword("");
            }

        })
    }

const verifyFunction=()=>{
    navigate('/user/verifyemail')
}
     
    const loginref = useRef(null);
    useEffect(() => {
        if (loginref.current) {
            loginref.current.scrollIntoView({ behavior: 'smooth' });
        }
    }, []);
    return (
        <>  
        <div style={{height:"100px"}}  className=' row d-flex  justify-content-center align-items-center   bg-muted'>
            <div style={{display:'none'}} ref={isError}  className="h-100 col-12 col-lg-4 col-md-8 col-sm-10 bg-light border rounded "> 
                <div className="text-center  pt-4">
                <h4 className="text-warning"> Plese verify The Email </h4>
                </div>
                <div className="text-center">
                <button onClick={verifyFunction} className="btn w-50 text-primary "> Verify</button>
                </div>
            </div>
        </div> 
        <div ref={loginref} className="  container-fluid bg-light overflow-hidden my-5 px-lg-0">
            <div className="container quote px-lg-0">
                <div className="  row g-0 mx-lg-0">
                    <div className="col-lg-6 ps-lg-0" style={{ minHeight: " 400px" }}>
                        <div className="position-relative h-100">
                            <img className="position-absolute img-fluid w-100 h-100" src="./support/img/login.png" alt='support' style={{ objectFit: "cover" }} />
                        </div>
                    </div>
                    
                    <div className="col-lg-6 quote-text py-5 wow fadeIn" data-wow-delay="0.5s">
                        <div className="p-lg-5 pe-lg-0">
                       
                            <div className="section-title text-start">
                                <h1 className="display-5 mb-4">Login Here</h1>
                            </div>
                            <p className="mb-4 pb-2">"Login here to manage your account, track your Product, view  history, and stay updated on upcoming events" </p>
                            <h4 > {message}</h4>
                            <form>
                                <div className="row g-3">
                                    <div className="col-12 col-sm-6">
                                        <input type="text" className="form-control border-0" placeholder="Your Email" value={email} onChange={e => setEmail(e.target.value)} style={{ height: "55px" }} />
                                    </div>
                                    <div className="col-12 col-sm-6">
                                        <input type="email" className="form-control border-0" placeholder="Your Password" style={{ height: "55px" }} onChange={e => setPassword(e.target.value)} value={password} />
                                    </div>
                                    <div className="col-12">
                                        <button className="btn btn-primary w-100 py-3" type="button"  disabled={isDisable.current} onClick={Login_user}>Submit</button>
                                    </div>
                                </div>
                            </form>
                           
                        </div>
                    </div>
                </div>
            </div>
        </div>
     </>

                )
}
                export default Login;