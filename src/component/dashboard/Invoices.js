import React, { useEffect, useState } from 'react'
import {db} from '../../firebase'
import { collection, deleteDoc, doc, getDocs, query, where } from 'firebase/firestore'
import { useNavigate } from 'react-router-dom'

const Invoices = () => {
  const [invoices,setInvoices]=useState([])
 
 const navigate=useNavigate()
  useEffect(()=>{
  getData()
 },[])

 const getData=async()=>{
  const q=query(collection(db,"invoice"),where('uid' ,"==" ,localStorage.getItem('uid')))
  const  querySnapshot=await getDocs(q);
  const data=querySnapshot.docs.map(doc=>({
    id:doc.id,
    ...doc.data()
  }))
  setInvoices(data)
 }

 const deleteInvoive=async(id)=>{
 const isSure=window.confirm("are you sure you want to delete")
 if(isSure){
    try{
        await deleteDoc(doc(db,'invoice',id))
        getData()
    }
    catch{
          window.alert("something is wrong")
    }
 }
 }

  return (
    <div>
      {
        invoices.map(data=>(
          <div className='box' key={data.id}>
            <p>{data.to}</p>
            <p>
               {data.date?.toDate
              ? data.date.toDate().toLocaleDateString()
              : "No date"}
              </p>
            <p>{data.total}</p>
            <button onClick={()=>{deleteInvoive(data.id)}} className='delete-btn'><i className="fa-solid fa-trash"></i> Delete</button>
            <button onClick={()=>{navigate('../invoice-detail',{state:data})}} className='delete-btn view-btn'><i className="fa-solid fa-eye"></i> View</button>
            </div>
        ))
      }
    {
      invoices.length<1 && <div className='no-invoice-wrapper'>
        <p>You have no invoice till now</p>
        <button onClick={()=>{navigate('/dashboard/new-invoice')}}>Create New Invoice</button>
        </div>
    }
    </div>
  )
}
export default Invoices;
