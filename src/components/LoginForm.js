import { useState } from "react"
import { FiEye } from "react-icons/fi";
import { FiEyeOff } from "react-icons/fi";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

function LoginForm({setLoggedIn}){
    const navigate = useNavigate();

    const [formData,setFormData] = useState({
        email:"",password:""
    })

    const [showPassword, setShowPassword] = useState(false);

    function changeHandler(event){
        setFormData(pre=>({
            ...pre,
            [event.target.name] : event.target.value
        }))
    }

    function submitHandler(event){
        event.preventDefault();
        setLoggedIn(true);
        navigate('/dashboard');
        toast.success("Logged In")
    }
    return(
        <form onSubmit={submitHandler}
            className="mt-[23px]"
        >
            <div>
                <label>
                    <p className="text-sm text-richblack-5 mb-[5px]">Email Address <sup className="text-pink-200">*</sup></p>
                    <input className="w-full px-[10px] py-[10px] rounded-md bg-richblack-800 text-richblack-5 border-b-[1px] border-b-richblack-200"
                        required
                        type="email"
                        name="email"
                        onChange={changeHandler}
                        value={formData.email}
                        placeholder="Enter email address"
                    />
                </label>
            </div>
            <div className="mt-[17px]">
                <label className="relative">
                    <p className="text-sm text-richblack-5 mb-[5px]">Password <sup className="text-pink-200">*</sup></p>
                    <input
                        className="w-full px-[10px] py-[10px] rounded-md bg-richblack-800 text-richblack-5 border-b-[1px] border-b-richblack-200"
                        required
                        autoComplete="off"
                        type={showPassword ? "text" : "password"}
                        name="password"
                        onChange={changeHandler}
                        value={formData.password}
                        placeholder="Enter password"
                    />
                    <div className="absolute top-[50%] -translate-y-[50%] right-[10px] bg-richblack-800 text-xl p-[5px] cursor-pointer"
                        onClick={()=>setShowPassword(pre=>!pre)}>
                        {
                            showPassword ? 
                            (<FiEye/>) :
                            (<FiEyeOff/>)
                        }  
                    </div>
                    <p className="text-xs max-w-max ml-auto mt-[7px] text-[#47a5c5] cursor-pointer">Forgot Password</p>
                </label>
            </div>

            <div>
               <button className="w-full bg-[#ffd60a] py-[8px] rounded-lg text-black mt-[42px] mb-[18px]">
                    Sign In
                </button> 
            </div>
        </form>
    )
}

export default LoginForm