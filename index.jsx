import { useState } from "react"
import './index.css'


function Login(){

    const[username,setusername]=useState("")
    const[password,setpassword]=useState("")
    const[isshow,setisshow]=useState(false)
    

const onUsername=(e)=>{
    setusername(e.target.value)

}

const onPassword=(e)=>{
    setpassword(e.target.value)
}

const checkbox=(e)=>{
    setisshow(!isshow)
    console.log(isshow)

}

const clearbtn=()=>{

    
    setpassword("");
    setusername("");

}




    return(
        <div className="indexdiv">
            <input type="text" placeholder="username" onChange={onUsername} value={username}/>
            <input type={isshow?"text":"password"} placeholder="password" onChange={onPassword} value={password}/>
             {
                 password.length > 0 && password.length == 3 && (
                    <p className="red">password is weak</p>
                )
             }

           {
                password.length > 4&& password.length == 7 && (
                    <p className="orange">password is medium</p>
                )
             }

            {
                password.length == 10 && (
                    <p className="green">password is strong</p>
                )
             }
            <input type="checkbox" onChange={checkbox} />
            <button>login</button>
            <button onClick={clearbtn}>clear</button>
            <p>{username.length} letters</p>
            
            
        </div>
    )
}






export default Login