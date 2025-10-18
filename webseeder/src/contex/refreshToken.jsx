import axios from 'axios';
import { createContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { useContext } from 'react';





export const refreshTokeknContex = createContext(false) ;

export const RefreshTokeknProvider = (props)=>{
  const navigate =useNavigate();

 

        const refreshaccesstoken=()=>{
         
             console.log("now api can calll");
              axios.post(`${process.env.REACT_APP_API_URL}refreshaccesstoken`,null,{withCredentials:true})
              .then((response)=>{
                console.log(response);
              })
              .catch((error)=>{
                console.log(error);

                if(error.response.status===403){
                  localStorage.clear();
                  navigate("/login");
                  //  alert("im in the navigate");

                }
              })
        }
          
    return(
       <refreshTokeknContex.Provider value={{refreshaccesstoken}}> 
        {props.children}
       </refreshTokeknContex.Provider>
    )
}

export const useRefreshTokeknContex = ()=>{return useContext(refreshTokeknContex)};