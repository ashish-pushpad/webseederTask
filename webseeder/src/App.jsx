import './App.css';
import { useState } from 'react';
import { Route,Routes ,useLocation} from 'react-router-dom';

import { RefreshTokeknProvider } from './contex/refreshToken.jsx';

import Topbar from './components/tobbar.jsx';
import Navbar from './components/navbar.jsx';
import Content from './components/content.jsx';

import Register from './components/Register.jsx';
import Footer from './components/footer.jsx';

import Login from "./components/Login.jsx"
import Home from './components/homepage.jsx';



function App() {
    const [isLogin,setIsLogin]=useState(false);
    // const location=useLocation();
    // const isLogin=location.pathname==='/login'||location.pathname==='/admin';

    return (
        <>
            {/* <Home/> */}
            <Topbar isLogin={isLogin} setIsLogin={setIsLogin}  />




            <Navbar isLogin={isLogin}  />


            <Routes>
                <Route path='/' element={<Content />}> </Route>
      
                <Route path='/ragistration' element={<Register />} ></Route>
                <Route path='/login' element={<Login isLogin={isLogin} setIsLogin={setIsLogin}  />} ></Route>
     
                <Route path='/user' element={<Content/>}> </Route>
                           
            </Routes>
           
            <Footer />
      
        </>
    );
}

export default App;
