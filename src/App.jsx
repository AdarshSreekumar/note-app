import { useEffect, useState } from 'react'

import './App.css'

function App() {

  // to store heading
  const [heading,setHeading]=useState("")

  // to store notes
  const [notes,setNotes]=useState("")

  // to display notes
  const [allNotes,setAllNotes]=useState([])

  console.log(allNotes);

  // clicking the add btn

  const addButton=()=>{
    if (!heading || !notes) {
      alert("Enter Heading & Notes")
    }else{
      setAllNotes([...allNotes,{id:Date.now(),heading,notes}])
      setHeading("")
      setNotes("")
    }
  }

  // clicking delete btn
  const deleteButton=(id)=>{
    setAllNotes(allNotes.filter(item=>item?.id!=id))

  }
// to localstorage
  useEffect(() => {
  localStorage.setItem('notes', JSON.stringify(allNotes))
}, [allNotes])




  
 

  return (
    <div  className='container my-5'>
      <h1 className='my-5 text-primary'>NOTE APP</h1>
      <div className=' my-5  d-flex justify-content-center align-items-center flex-column p-5'>

        <input value={heading} onChange={e=>setHeading(e.target.value)} type="text" className='form-control w-50 m-3' placeholder='Enter Heading' />
         <input value={notes} onChange={e=>setNotes(e.target.value)} type="text" className='form-control w-50 m-3' placeholder='Enter Notes' />
         <button onClick={addButton} className='btn btn-primary m-3'>ADD</button>

      </div>

      <div>
        <ul className='list-group'>
          {
            allNotes?.map((item)=>(
              <li key={item.id} className='list-group-item'><h3>{item?.heading}</h3> <p>
              {item?.notes}</p><button onClick={()=>deleteButton(item?.id)} className='btn btn-primary   ms-3'>Delete</button></li>
            ))
          }

        </ul>
      </div>

     
    </div>
  )
}

export default App
