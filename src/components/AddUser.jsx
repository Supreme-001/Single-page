import React, { useState } from 'react'

const AddUser = ({submitUser}) => {
      const [firstname, setfirstname] = useState("");
      const [lastname, setlastname] = useState("");
      const [email, setemail] = useState("");
      const [password, setpassword] = useState("");
  return (
    <div>
          <input
        type="text"
        placeholder=" first name"
        onChange={(e) => setfirstname(e.target.value)}
      />
      <input
        type="text"
        placeholder=" last name"
        onChange={(e) => setlastname(e.target.value)}
      />
      <input
        type="text"
        placeholder=" email"
        onChange={(e) => setemail(e.target.value)}
      />
      <input
        type="text"
        placeholder=" password"
        onChange={(e) => setpassword(e.target.value)}
      />
      <button onClick={()=>submitUser({firstname,lastname,email,password})}>Submit</button>
    </div>
  )
}

export default AddUser