import { NavLink } from 'react-router-dom'
import logo from '../assets/Logo.svg'
import toast from 'react-hot-toast';
import { FiMenu } from "react-icons/fi";
import { useState } from 'react';
import { RxCross2 } from "react-icons/rx";

function NavBar({loggedIn,setLoggedIn}){
    const [menuClick, setMenuClick] = useState(false);
    function menuClickHandler(){
        setMenuClick(pre=>!pre);
    }
    return(
        <div>
            <nav className='max-w-[1160px] w-[92%] hidden md:flex  justify-between mx-auto mt-[15px] items-center text-richblack-100'>
                <div>
                    <NavLink to="/">
                        <img
                            src={logo}
                            className='w-[160px]'
                        />
                    </NavLink>
                </div>
                <ol className='flex gap-[24px]'>
                    <li>
                        <NavLink to="/">Home</NavLink>
                    </li>
                    <li>
                        <NavLink to="#">About</NavLink>
                    </li>
                    <li>
                        <NavLink to="#">Contact</NavLink>
                    </li>
                </ol>

                {/* button */}
                <div className='flex gap-[16px] items-center'>
                    {!loggedIn &&
                    <NavLink to="/login">
                        <button className='bg-richblack-800 px-[12px] py-[8px] rounded-md border-[1px] border-richblack-700'>Log in</button>
                    </NavLink>
                    }
                    {!loggedIn &&
                        <NavLink to="/signup">
                            <button className='bg-richblack-800 px-[12px] py-[8px] rounded-md border-[1px] border-richblack-700'>Sign up</button>
                        </NavLink>
                    }
                    {loggedIn &&
                        <NavLink to="/">
                            <button className='bg-richblack-800 px-[12px] py-[8px] rounded-md border-[1px] border-richblack-700'
                                onClick={()=>{
                                    setLoggedIn(false);
                                    toast.success("Logged Out");
                                }}>
                                    Log out
                                </button>
                        </NavLink>
                    }
                    {loggedIn &&           
                        <NavLink to="/dashboard">
                            <button className='bg-richblack-800 px-[12px] py-[8px] rounded-md border-[1px] border-richblack-700'>Dashboard</button>
                        </NavLink>
                    }
                </div>
            </nav>



            <nav className='w-[92%] mx-auto mt-[15px] flex justify-between relative md:hidden'>
                <div>
                    <NavLink to='/'>
                        <img src={logo} 
                            className='w-[250px]'
                        />
                    </NavLink>
                </div>
                { !menuClick?
                (<div className='text-[35px]'
                    onClick={()=>{
                       setMenuClick(true);
                    }}
                    >
                    <FiMenu/>
                </div>)
                :
                (   
                <ul className={`bg-richblack-800 text-[20px] space-y-[10px] px-[15px] py-[10px] absolute right-0 z-10`}>
                        <RxCross2 className='absolute top-[3px] right-[1px] cursor-pointer'
                            onClick={()=>setMenuClick(false)}
                        />
                        <li onClick={menuClickHandler}>
                            <NavLink to="/">Home</NavLink>
                        </li>
                        <li onClick={menuClickHandler}>
                            <NavLink to="#">About</NavLink>
                        </li>
                        <li onClick={menuClickHandler}>
                            <NavLink to="#">Contact</NavLink>
                        </li>
                    {    !loggedIn &&
                        <li onClick={menuClickHandler}>
                            <NavLink to="/login">Login</NavLink>
                        </li>
                    }
                    {   !loggedIn &&
                        <li onClick={menuClickHandler}>
                            <NavLink to="/signup">Signup</NavLink>
                        </li>
                    }

                
                    {  loggedIn &&
                        <li onClick={menuClickHandler}>
                            <NavLink to="/dashboard">Dashboard</NavLink>
                        </li>
                    }

                    {   loggedIn &&
                        <li onClick={()=>{
                            setMenuClick(pre=>!pre)
                            setLoggedIn(false);
                            toast.success("Logged Out!")
                        }}>
                            <NavLink to="/">Logout</NavLink>
                        </li>
                    }
                </ul>
                )
            }
            </nav>
        </div>
    )
}

export default NavBar