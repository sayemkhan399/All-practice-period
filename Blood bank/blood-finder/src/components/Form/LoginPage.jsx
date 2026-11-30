// import { useState } from "react";
import { FcGoogle } from "react-icons/fc";
import { Link } from "react-router-dom";
import AccountPage from "./AccountPage";
import { useContext } from "react";
import { AuthContext } from "../../providers/AuthProvider";
import { useNavigate } from "react-router-dom";
import { GoogleAuthProvider, signInWithPopup } from "firebase/auth";
import { auth } from "../../firebase/firebase.init";

const LoginPage = () => {
  const {signInUser}=useContext(AuthContext);
  const navigate = useNavigate();
  const provider=new GoogleAuthProvider();

  const handleSignIn= (event) => {
    event.preventDefault();
    const email = event.target.email.value;
    const password = event.target.password.value;
    
    console.log(email, password);
    signInUser(email,password)
    .then(result=>{
      console.log("User signed in:", result.user);
      navigate("/");
    })
    .catch(error=>{
      console.log(error.message);
    })
  }

  const handleGoogleSignIn = () => {
    signInWithPopup(auth,provider)
      .then((result) => {
        const user = result.user;
        console.log("Google sign-in successful:", user);
        navigate("/");
      })
      .catch((error) => {
        console.error("Error during Google sign-in:", error.message);
      });

  }

  return (
    <div className="w-full h-[90vh]">
      <div className="w-full h-[30%] flex justify-center items-center pt-5">
        <h1 className="text-5xl font-bold text-rose-800">Sign In</h1>
      </div>
      <div className="hero  h-[50%] w-full">
        <form className="hero-content flex-col w-full" onSubmit={handleSignIn}> 
          <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl">
            <div className="card-body">
              <fieldset className="fieldset">
                <label className="label font-bold text-lg text-gray-600">Email</label>
                <input
                  type="email"
                  name="email"
                  className=" border-b-2 w-full h-10 p-3 border-dotted border-gray-400 outline-none"
                  placeholder="Email"
                  
                  required
                />
                <label className="label font-bold text-lg text-gray-600"> Password</label>
                <input
                  type="password"
                  name="password"
                  className="border-b-2 w-full h-10 p-3 border-dotted outline-none border-gray-400"
                  placeholder="Password"
                  
                  required
                />
                <div className="flex justify-end items-center">
                  <a className="link link-hover">Forgot password?</a>
                </div>
                <button type="submit" className="btn btn-neutral bg-rose-600 border-none mt-4 rounded-full">
                  Login
                </button>
                <button type="button" className="btn btn-outline mt-2 rounded-2xl" onClick={handleGoogleSignIn}>
                  <FcGoogle />
                  Continue with Google
                </button>
                <div className="flex gap-2">
                  <h1>Don't have an account yet?</h1>
                  <button
                    type="button"
                    className="link link-hover"
                   
                  >
                    <Link to={'/sinup'}>Create</Link>
                  </button>
                </div>
              </fieldset>
            </div>
          </div>
        </form>
      </div>
    </div>
    
  );
  
};

export default LoginPage;
