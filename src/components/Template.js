import frame from '../assets/frame.png';
import LoginForm from './LoginForm';
import SignupForm from './SignupForm';
import { FaGoogle } from "react-icons/fa";
function Template({title,desc1,desc2,formType,image,setLoggedIn}){
    return(
        <div className='max-w-[1160px] w-[90%] mx-auto flex md:flex-row flex-col-reverse items-center md:justify-between mb-[50px] gap-x-[50px]'>
            {/* left */}
            <div className='flex flex-col mt-[60px] max-w-[100%] md:max-w-[450px] w-full'>
                <h1 className='text-[30px] font-bold text-richblack-5 leading-[40px]'>{title}</h1>
                    <p className='w-full text-[18px] text-richblack-100 mt-[15px]'>{desc1}</p>
                    <p className='w-full text-[18px] text-[#47a5c5] italic'>{desc2}</p>
                    {
                        formType === "login" ?
                        (<LoginForm setLoggedIn={setLoggedIn}/>) :
                        (<SignupForm setLoggedIn={setLoggedIn}/>)
                    }

                    <div className='flex items-center gap-[10px]'>
                        <div className='w-full h-[1px] bg-richblack-700'></div>
                        <p className='text-richblack-700 text-sm'>OR</p>
                        <div className='w-full h-[1px] bg-richblack-700'></div>
                    </div>

                    <button className='border border-richblack-700 py-[8px] rounded-md flex items-center justify-center max-h-max gap-[10px] mt-[25px]'>
                        <svg className='w-[20px] h-[20px]' xmlns="http://www.w3.org/2000/svg" width="2443" height="2500" preserveAspectRatio="xMidYMid" viewBox="0 0 256 262" id="google">
                        <path fill="#4285F4" d="M255.878 133.451c0-10.734-.871-18.567-2.756-26.69H130.55v48.448h71.947c-1.45 12.04-9.283 30.172-26.69 42.356l-.244 1.622 38.755 30.023 2.685.268c24.659-22.774 38.875-56.282 38.875-96.027"></path>
                        <path fill="#34A853" d="M130.55 261.1c35.248 0 64.839-11.605 86.453-31.622l-41.196-31.913c-11.024 7.688-25.82 13.055-45.257 13.055-34.523 0-63.824-22.773-74.269-54.25l-1.531.13-40.298 31.187-.527 1.465C35.393 231.798 79.49 261.1 130.55 261.1"></path>
                        <path fill="#FBBC05" d="M56.281 156.37c-2.756-8.123-4.351-16.827-4.351-25.82 0-8.994 1.595-17.697 4.206-25.82l-.073-1.73L15.26 71.312l-1.335.635C5.077 89.644 0 109.517 0 130.55s5.077 40.905 13.925 58.602l42.356-32.782"></path>
                        <path fill="#EB4335" d="M130.55 50.479c24.514 0 41.05 10.589 50.479 19.438l36.844-35.974C195.245 12.91 165.798 0 130.55 0 79.49 0 35.393 29.301 13.925 71.947l42.211 32.783c10.59-31.477 39.891-54.251 74.414-54.251"></path>
                        </svg>
                        <p>Sign in with Google</p>
                    </button>
            </div>
            {/* right */}
            <div className='relative mt-[65px] max-h-max w-[85%] md:max-w-[450px]'>
                <img src={frame} loading='eager' className='md:w-[450px] w-full'/>
                <img src={image} loading='eager'
                    className='md:w-[450px] w-full absolute bottom-[17px] right-[15px]'
                />
            </div>
        </div>
    )
}
// w-[450px] absolute bottom-[17px] right-[15px]
export default Template;