import React from 'react'

const Prop2 = ({isLoggedIn}) => {
  return (
    <div>
      {isLoggedIn?"Welcome user":"Please Login"}
    </div>
  );
}

export default Prop2
