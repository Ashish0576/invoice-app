import React from 'react'
import { Link, Outlet, useNavigate } from 'react-router-dom'
import '../../component/dashboard/dashboard.css'
import { auth } from '../../firebase'
import { signOut } from 'firebase/auth'


const Dashboard = () => {
const navigate=useNavigate()

const logout=()=>{
  signOut(auth).then(()=>{
    localStorage.clear()
    navigate('/login')
  }).catch((error)=>{
    console.log(error)
  });
}

  return (
    <div className='dashboard-wrapper'>
        <div className='side-nav'>
        <div className='profile-info'> 
            <p>{localStorage.getItem('cName')}</p>
            <button onClick={logout}>logout</button>
        </div>
        <hr />
        <div className='menu'>
         <Link to='/dashboard/home'  className='menu-link'><i className="fa-solid fa-house"></i> Home</Link>
         <Link to='/dashboard/invoices' className='menu-link'><i className="fa-solid fa-file-lines"></i> Invoices</Link>
         <Link to='/dashboard/new-invoice' className='menu-link'><i className="fa-solid fa-file-circle-plus"></i> New Invoice</Link>
         <Link to='/dashboard/setting' className='menu-link'><i className="fa-solid fa-gear"></i> Setting</Link>
        </div>
        </div>

        <div className='main-nav'>
        <Outlet/>
        </div>
    </div>
  )
}

export default Dashboard