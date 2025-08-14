import Template from "../components/Template"
import image from "../assets/login.png"
function Login({setLoggedIn}){
    return(
        <Template
            title="Welcome Back"
            desc1="Build skills for today, tomorrow, and beyond."
            desc2="Education to future-proof your career."
            formType="login"
            image={image}
            setLoggedIn={setLoggedIn}
        />
    )
}

export default Login