import React, { useRef, useState } from 'react'
import '../login/login.css'
import { Link, useNavigate } from 'react-router-dom'
import {auth,db,} from '../../firebase'
import {createUserWithEmailAndPassword,updateProfile } from "firebase/auth";
import {setDoc,doc} from 'firebase/firestore'

const Register= () => {
  const fileInputRef=useRef(null)
  const [email,setEmail]=useState('')
  const [password,setPassword]=useState('')
  const[displayName,setDisplayName]=useState('')

  const navigate=useNavigate()
  
  const submitHandler=(e)=>{
    e.preventDefault()
    console.log(email,password)

    createUserWithEmailAndPassword(auth,email,password)
    .then(newUser=>{
      console.log(newUser)
      updateProfile(newUser.user,{
        displayName:displayName
      })

       setDoc(doc(db,"users",newUser.user.uid),{
        uid:newUser.user.uid,
        displayName:displayName,
        email:email
       })
         navigate('/dashboard')
         localStorage.setItem('cName',newUser.user.displayName)
         localStorage.setItem('email',newUser.user.email)
         localStorage.setItem('uid',newUser.user.uid)
        })
    .catch(err=>{
      console.log(err)
    })
  }
  return (
    <div className='login-wrapper'>
        <div className='login-container'>
         <div className='login-boxes login-left'>

         </div>

         <div className='login-boxes login-right'>
             <h2 className='login-heading'>Create Your Account</h2>
             <form onSubmit={submitHandler}>
                <input onChange={(e)=>{setEmail(e.target.value)}}   className='login-input' type='text' placeholder='Email'/>
                <input  onChange={(e)=>{setDisplayName(e.target.value)}} className='login-input' type='text' placeholder='Company Name'/>
                <input onChange={(e)=>{setPassword(e.target.value)}}     className='login-input' type='password' placeholder='password'/>
                <input style={{display:'none'}} className='login-input' type='file' ref={fileInputRef} />
                {/* <input className='login-input' type='button' value=' select your logo' onClick={()=>{fileInputRef.current.click()}}/> */}
                <input className='login-input login-btn' type='submit'/>
             </form>
             <Link to={'/login'} className='register-link'>Login with Your Account</Link>
         </div>
        </div>
             
    </div>
  )
}

export default Register