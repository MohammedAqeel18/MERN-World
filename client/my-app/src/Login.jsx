import { useState } from "react";
import { loginUser } from "./Api.js";

function Login(){
    const [email,setEmail] = useState("");
    const [password,setPassword] = useState("");

    const handleSubmit = async (e) => {
        e.preventDefault();

        const data = await loginUser({email  , password});
        console.log(data);

        if(data.token){
            localStorage.setItem("token", data.token);
            alert("Login Successful");
        }else{
            alert(data.message)
        }
    };

    return(
        <form onSubmit={handleSubmit}>
            <input
            type="email"
            placeholder="email"
            onChange={(e)=> setEmail(e.target.value)}
            />

            <input
            type="password"
            placeholder="password"
            onChange={(e)=> setPassword(e.target.value)}
/>

<button type="submit">Login</button>

             </form>
    );
}

export default Login;
