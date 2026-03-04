import React, { Component } from 'react'
import UsersClass from './pages/UsersClass'
import UsersFunction from './pages/usersFunction'

 class App extends Component {
  render() {
    return (
      <div>
        <UsersClass/>
        <UsersFunction/>
        
      </div>
    )
  }
}

export default App
