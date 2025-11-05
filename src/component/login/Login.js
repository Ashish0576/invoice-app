import React from 'react'
import './login.css'
import { Link,useNavigate } from 'react-router-dom'
import {auth} from '../../firebase'
import { useState } from 'react'
import {  signInWithEmailAndPassword } from "firebase/auth";
const Login = () => {

const [email,setEmail]=useState('')
const [password,setPassword]=useState('')
const [error, setError] = useState('');
const navigate=useNavigate()

const submitHandler=(e)=>{
  e.preventDefault();

if (!email || !password) {
      setError('Please fill in all fields.');
      return;
    }

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setError('Invalid email format.');
      return;
    }

  signInWithEmailAndPassword(auth,email,password)
  .then((userCredential) => {
    // Signed in 
    const user = userCredential.user;
    console.log(user)
    localStorage.setItem('cName',user.displayName)
    localStorage.setItem('email',user.email)
    localStorage.setItem('uid',user.uid)


    navigate('/dashboard')
    // ...
  })
  .catch((error) => {
        // ✅ 4️⃣ Handle Firebase errors
        if (error.code === 'auth/user-not-found') {
          setError('No user found with this email.');
        } else if (error.code === 'auth/wrong-password') {
          setError('Incorrect password.');
        } else if (error.code === 'auth/invalid-email') {
          setError('Invalid email address.');
        } else {
          setError('Login failed. Please try again.');
        }
      });
  };
  return (
    <div className='login-wrapper'>
        <div className='login-container'>
         <div className='login-boxes login-left'>

         </div>

         <div className='login-boxes login-right'>
             <h2 className='login-heading'>Login</h2>
             <form onSubmit={submitHandler}>
                <input onChange={(e)=>{setEmail(e.target.value)}}   className='login-input' type='text' placeholder='Email'/>
                <input onChange={(e)=>{setPassword(e.target.value)}}     className='login-input' type='password' placeholder='password'/>
                 {error && <p style={{ color: 'red', fontSize: '14px', marginTop: '5px' }}>{error}</p>}
                <input className='login-input login-btn' type='submit'/>
             </form>
             <Link to={'/register'} className='register-link'>Create an Account</Link>
         </div>
        </div>
             
    </div>
  )
}

export default Login