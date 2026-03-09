import { useState } from "react"

function Settings(){

const [name,setName] = useState("Admin")
const [password,setPassword] = useState("")
const [message,setMessage] = useState("")

function updateName(){
setMessage("Profile name updated successfully")
}

function updatePassword(){
setPassword("")
setMessage("Password updated successfully")
}

return(

<div>

<h1>Settings</h1>

<div className="settings-card">

<h3>Change Profile Name</h3>

<input
type="text"
value={name}
onChange={(e)=>setName(e.target.value)}
/>

<button onClick={updateName}>Update Name</button>

</div>

<div className="settings-card">

<h3>Change Password</h3>

<input
type="password"
placeholder="Enter new password"
value={password}
onChange={(e)=>setPassword(e.target.value)}
/>

<button onClick={updatePassword}>Update Password</button>

</div>

{message && <p>{message}</p>}

</div>

)

}

export default Settings