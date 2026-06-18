import React from 'react'

const CondRend = () => {
    const user={name:"Anshika",role:"Admin"};
  return (
    <div>
      <h2>Hello{user.name}</h2>
      {user.role=="Admin" && <button>Admin panel</button>}
      {user.role=="user" && <button>User dashboard</button>}
      {!user.role && <button>Access denied</button>}
    </div>
  )
}

export default CondRend
