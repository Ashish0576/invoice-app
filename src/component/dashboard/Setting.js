import React, { useState } from 'react'
import { auth, db } from '../../firebase'
import { updateProfile } from 'firebase/auth'
import { doc, updateDoc } from 'firebase/firestore'

const Setting = () => {
  const [displayName, setDisplayName] = useState(localStorage.getItem('cName'))

  const updateCompanyName = async () => {
    try {
      await updateProfile(auth.currentUser, {
        displayName: displayName
      })
      await updateDoc(doc(db, "users", localStorage.getItem('uid')), {
        displayName: displayName
      })
      localStorage.setItem('cName', displayName)
      window.location.reload()
    } catch (err) {
      console.log(err)
    }
  }

  return (
    <div>
      <div className='setting-wrapper'>
        <div className='update-cName'>
          <input onChange={e => setDisplayName(e.target.value)} type='text' placeholder='Company Name' value={displayName} />
          <button onClick={updateCompanyName}>Update Company Name</button>
        </div>
      </div>
    </div>
  )
}

export default Setting

