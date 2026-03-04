import React, { Component } from 'react'

export class UsersClass extends Component {

    constructor(){
        super();
        this.state={users:[]}
    }

    userFunction=async ()=>{
        try {
            const res= await fetch('https://jsonplaceholder.typicode.com/users')
      this.setState({users:await res.json()}) 
            
        } catch (error) {
           console.log(error) 
        }
        
    }

    componentDidMount(){
        this.userFunction()
    }

  render() {
    return (
      <div>
        {this.state.users.map((user)=>{
            return<div key={user.id}>
                <h2>Name: {user.name}</h2>
                <h3>Username: {user.username}</h3>
                <p>Email: {user.email}</p>
                
                
            </div>
        })}
      </div>
    )
  }
}

export default UsersClass
