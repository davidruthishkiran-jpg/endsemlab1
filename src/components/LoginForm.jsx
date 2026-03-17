import React, { useState } from 'react'

function LoginForm() {
  const [name, setName] = useState('')
  const [password, setPassword] = useState('')

  return (
    <div>
      <h3>Login</h3>
      <input type="text" value={name} onChange={(e) => setName(e.target.value)}/>
      <br />
      <input type="password" value={password} onChange={(e) => setPassword(e.target.value)}/>
      <br />
      <button>Login</button>
    </div>
  )
}

export default LoginForm
