import { createContext ,useContext, useState} from "react";

export const auth=createContext();


export const authContexProvider=()=>{
    const [isLogin,setIsLogin]=useState(false);
}

