import React from 'react'

function Signin() {
return (
<div className="p-6 max-w-md">
<h1 className="text-3xl font-bold mb-4">Sign In 🔐</h1>
<input type="email" placeholder="Email" className="border p-2 w-full mb-3" />
<input type="password" placeholder="Password" className="border p-2 w-full mb-3" />
<button className="bg-green-600 text-white px-4 py-2 rounded w-full">Sign In</button>
</div>
)
}
export default Signin