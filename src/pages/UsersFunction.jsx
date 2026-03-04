import React,{useEffect,useState} from 'react'

const UsersFunction = () => {

   const [users,setUsers]=useState([]);

    
   useEffect(()=>{
    const usersInformation=async()=>{

        try {
           const res= await fetch ('https://jsonplaceholder.typicode.com/users')
            setUsers(await res.json())
        } catch (error) {
            console.log(error)
        }
   }
    usersInformation();
   },[]);

   

  return (
    <div>
        {users.map((user)=>{
            return<div key={user.id}>
                <h2>Name: {user.name}</h2>
                <h3>Userwebsite: {user.website}</h3>
            </div>
        })}
    </div>
  )
}

export default UsersFunction;