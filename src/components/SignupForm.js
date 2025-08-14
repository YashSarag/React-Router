import { useState } from "react"
import { FiEye } from "react-icons/fi";
import { FiEyeOff } from "react-icons/fi";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
function SignupForm({setLoggedIn}){
    const navigate = useNavigate();
    
    const [formData,setFormData] = useState({
        fname:"",lname:"",email:"",password:"",confirmPassword:"",accountType:"student"
    })
    console.log(formData)
    const [showPassword, setShowPassword] = useState({
        password:false,confirmPassword:false
    });

    function changeHandler(event){
        setFormData(pre=>({
            ...pre,
            [event.target.name] : event.target.value
        }))
    }

    function submitHandler(event){
        event.preventDefault();
        if(formData.password === formData.confirmPassword){
            setLoggedIn(true);
            navigate('/dashboard');
            toast.success("Logged In")
        }else{
            toast.error("Passwords do not mathch")
        }

    }
    return(
        <form onSubmit={submitHandler}>
            <div className="bg-richblack-800 max-w-max flex gap-[15px] text-richblack-5 rounded-full px-[5px] py-[5px] mt-[25px] mb-[25px]">
                <label className={`${formData.accountType === "student" ? "bg-richblack-900":"bg-transparent"} px-[20px] py-[8px] rounded-full`} htmlFor="student">Student</label>
                <input className="hidden"
                    type="radio"
                    id="student"
                    name="accountType"
                    value="student"
                    onChange={changeHandler}
                    checked= {formData.accountType === "student" ? true : false}
                />
                <label className={`${formData.accountType === "instructor" ? "bg-richblack-900":"bg-transparent"} px-[12px] py-[8px] rounded-full`} htmlFor="instructor">Instructor</label>
                <input className="hidden"
                    type="radio"
                    id="instructor"
                    name="accountType"
                    value="instructor"
                    onChange={changeHandler}
                    checked= {formData.accountType === "instructor" ? true : false}
                />
            </div>

            <div className="flex justify-between gap-[15px]">
                <div className="w-full">
                    <label>
                        <p className="text-sm text-richblack-5 mb-[5px]">First Name <sup className="text-pink-200">*</sup></p>
                        <input className="w-full px-[10px] py-[10px] rounded-md bg-richblack-800 text-richblack-5 border-b-[1px] border-b-richblack-200"
                            required
                            type="text"
                            name="fname"
                            onChange={changeHandler}
                            value={formData.fname}
                            placeholder="Enter first name"
                        />
                    </label>
                </div>
                <div className="w-full">
                    <label>
                        <p className="text-sm text-richblack-5 mb-[5px]">Last Name <sup className="text-pink-200">*</sup></p>
                        <input className="w-full px-[10px] py-[10px] rounded-md bg-richblack-800 text-richblack-5 border-b-[1px] border-b-richblack-200"
                            required
                            type="text"
                            name="lname"
                            onChange={changeHandler}
                            value={formData.lname}
                            placeholder="Enter last name"
                        />
                    </label>
                </div>
            </div>
            <div className="mt-[17px]">
                <label className="">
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

            <div className="flex justify-between gap-[15px] mt-[17px]">
                <div className="w-full">
                    <label className="relative">
                        <p className="text-sm text-richblack-5 mb-[5px]">Create Password <sup className="text-pink-200">*</sup></p>
                        <input className="w-full px-[10px] py-[10px] rounded-md bg-richblack-800 text-richblack-5 border-b-[1px] border-b-richblack-200"
                            required
                            autoComplete="off"
                            type={showPassword.password ? "text" : "password"}
                            name="password"
                            onChange={changeHandler}
                            value={formData.password}
                            placeholder="Enter password"
                        />
                        <div  className="absolute top-[52%] right-[10px] bg-richblack-800 text-xl p-[5px] cursor-pointer"
                            onClick={()=>setShowPassword(pre=>({...pre,password:!pre.password}))}>
                            {
                                showPassword.password ? 
                                (<FiEye/>) :
                                (<FiEyeOff/>)
                            }  
                        </div>
                    </label>
                </div>
                <div className="w-full">
                    <label className="relative">
                        <p className="text-sm text-richblack-5 mb-[5px]">Confirm Password <sup className="text-pink-200">*</sup></p>
                        <input className="w-full px-[10px] py-[10px] rounded-md bg-richblack-800 text-richblack-5 border-b-[1px] border-b-richblack-200"
                            required
                            autoComplete="off"
                            type={showPassword.confirmPassword ? "text" : "password"}
                            name="confirmPassword"
                            onChange={changeHandler}
                            value={formData.confirmPassword}
                            placeholder="Confirm password"
                        />
                        <div  className="absolute top-[52%] right-[10px] bg-richblack-800 text-xl p-[5px] cursor-pointer"
                            onClick={()=>setShowPassword(pre=>({...pre,confirmPassword:!pre.confirmPassword}))}>
                            {
                                showPassword.confirmPassword ? 
                                (<FiEye/>) :
                                (<FiEyeOff/>)
                            }  
                        </div>
                    </label>
                </div>
            </div>
           

            <div>
               <button className="w-full bg-[#ffd60a] py-[8px] rounded-lg text-black mt-[42px] mb-[18px]">Create Account</button> 
            </div>
        </form>
    )
}

export default SignupForm