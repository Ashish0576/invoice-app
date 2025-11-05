import React, { useState } from 'react'
import { db } from '../../firebase'
import { collection, addDoc, Timestamp } from 'firebase/firestore'
import { useNavigate } from 'react-router-dom'


 const NewInvoice = () => {
const [to,setTo]=useState('')
const [phone,setPhone]=useState('')
const [address,setAddress]=useState('')
const[name,setName]=useState('')
const [price,setPrice]=useState('')
const [quantity,setQuantity]=useState('')


// const[product,setProduct]=useState([
//   {id:0,name:'Laptop',price:80000,qty:2},
//   {id:1,name:'Printer',price:62900,qty:3},
//   {id:3,name:'Mobile',price:180000,qty:6}
// ])

const[product,setProduct]=useState([])
  
const navigation= useNavigate()

const[total,setTotal]=useState(0)
const addProduct=()=>{
  setProduct([...product,{'id':product.length,'name':name,'qty':quantity,'price':price}])
  const t=quantity*price
  setTotal(total+t)
  setName('')
  setQuantity(1)
  setPrice('')
}

const saveData=async()=>{
  console.log(to,phone,address)
  console.log(product)
  console.log(total)
  const data=await addDoc(collection(db,'invoice'),{
    to:to,
    phone:phone,
    address:address,
    product:product,
    total:total,
    uid:localStorage.getItem('uid'),
    date:Timestamp.fromDate(new Date())
  })
  console.log(data)
  navigation('/dashboard/invoices')
}

  return (
    <div>
      <div className='header-row'>
      <p className='new-invoice-heading'>New Invoice</p>
      <button onClick={saveData} className='add-btn' type='button'>Save Data</button>
      </div>
    <form className='new-invoice-form'>
      <div className='first-row'>
        <input onChange={e=>{setTo(e.target.value)}} placeholder='To' value={to}/>
        <input onChange={e=>{setPhone(e.target.value)}} placeholder='phone' value={phone}/>
        <input onChange={e=>{setAddress(e.target.value)}} placeholder='Address'value={address}/>
      </div>

        <div className='first-row'>
        <input onChange={e=>{setName(e.target.value)}} placeholder='product name' value={name}/>
        <input onChange={e=>{setQuantity(e.target.value)}} type='number'placeholder='quantity' value={quantity}/>
        <input onChange={e=>{setPrice(e.target.value)}} type='number' placeholder='price'value={price}/>

      </div>
        <button onClick={addProduct} className='add-btn' type='button'>Add Product</button>
      </form>

     {product.length>0&& <div className='product-wrapper'>
                    <div className='product-list'>
              <p>S.no</p>
              <p>Product Name</p>
              <p>Quantity</p>
              <p>Price</p>
              <p>Total Price</p>
              </div>
        {
          product.map((data,index)=>(
            <div className='product-list' key={index}>
              <p>{index+1}</p>
              <p>{data.name}</p>
              <p>{data.qty}</p>
              <p>{data.price}</p>
              <p>{data.qty*data.price}</p>
              </div>
          ))
        }
         <div className='total-wrapper'>
          <p>Total:{total}</p>
          </div>

      </div>
      }
    </div>
  )
}
export default NewInvoice;