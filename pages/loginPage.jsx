import axios from "axios";
import { useState } from "react";
import toast from "react-hot-toast";
import { Link, useNavigate } from "react-router-dom";

export default function LoginPage() {
    const [email , setEmail] = useState("");
    const [password , setPassword] = useState("");
    const navigate = useNavigate()




    function handleLogin(){
        console.log("Email" , email)
        console.log("password" , password)

        axios.post(import.meta.env.VITE_API_URL + "/users/login" , {
        email : email,
        password : password
    }).then(
        (Response)=>{
            toast.success("Login Sucessfull")
            // console.log("login sucessfull" , Response.data)
            localStorage.setItem("token" , Response.data.token)

            if(Response.data.isAdmin){
                //Redirect to admin Dashboard
                navigate("/admin")


            }else{
                //rederect to the Homepage
                navigate("/")


            }
        }
    ).catch(
        (error)=>{
            // alert(error.response.data.message)
           toast.error(error.response.data.message)
        }
    )
    }

    

    return(
        <div className="w-full h-screen flex justify-center items-center bg-[url('/loginbg.jpg')] bg-center bg-cover bg-no-repeat relative before:content-[''] before:absolute before:inset-0 before:bg-black/30">
            <div className="w-1/2 h-full relative z-10">
            
            </div>
            <div className="w-1/2 h-full flex justify-center items-center relative z-10">
                <div className="w-[400px] h-[500px] bg-white/10 backdrop-blur-2xl border border-white/20 rounded-3xl shadow-[0_8px_32px_0_rgba(0,0,0,0.37)] flex flex-col justify-center items-center p-6 transition-all duration-300">

                    <h1 className="text-4xl font-extrabold mb-10 text-secondary tracking-wide drop-shadow-sm">Sign in</h1>
                    <input 
                        onChange={
                            (e)=>{
                                setEmail(e.target.value)
                            }
                        }
                        type="text" 
                        placeholder="username" 
                        className="w-3/4 p-3.5 mb-5 rounded-xl bg-white/20 border border-white/30 text-white placeholder-white/70 backdrop-blur-md shadow-inner focus:outline-none focus:ring-2 focus:ring-white/60 focus:bg-white/30 transition-all duration-300" 
                    />
                    <input 
                        onChange={
                            (e)=>{
                                setPassword(e.target.value)
                            }
                        }
                        type="password" 
                        placeholder="Password" 
                        className="w-3/4 p-3.5  rounded-xl bg-white/20 border border-white/30 text-white placeholder-white/70 backdrop-blur-md shadow-inner focus:outline-none focus:ring-2 focus:ring-white/60 focus:bg-white/30 transition-all duration-300" 
                    />
                    <p className="mb-6 w-3/4 text-right text-sm text-white/80 tracking-wide">
                        Forget password?{" "}
                        <Link to="/forget-password" className="text-white font-semibold underline underline-offset-4 decoration-white/50 hover:decoration-white hover:text-secondary transition-all duration-300 cursor-pointer">
                            Click Here
                        </Link>
                    </p>
                    <button onClick={handleLogin} className="w-3/4 p-3.5 bg-accent text-white font-semibold rounded-xl shadow-lg hover:brightness-110 hover:shadow-xl active:scale-[0.98] transition-all duration-300 cursor-pointer">
                        Sign in
                    </button>

                    <p className="mb-6 mt-3 text-[12px] text-white/80 tracking-wide">
                        Don't have an account?{" "}
                        <Link to="/register" className="text-white font-semibold underline underline-offset-4 decoration-white/50 hover:decoration-white hover:text-secondary transition-all duration-300 cursor-pointer">
                            Click Here to Register
                        </Link>
                    </p>

                </div>
            </div>
        </div>
    )
}