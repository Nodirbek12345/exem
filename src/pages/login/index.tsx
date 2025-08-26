import { memo, useState } from 'react';

const Login = () => {
  const [username,setUsername]=useState("")
  const [password,setPassword]=useState("")
const handleSubmit = (e:any)=>{
  e.preventDefault()
  alert(`
    username : ${username}
    password : ${password}
    `)
}
  return (
    <div className="w-[300px] bg-gray-500 m-auto h-[400px] flex flex-col">
      <h2 className='text-center mt-8 text-2xl'>Login</h2>
      <form onSubmit={handleSubmit} action="" className='flex flex-col items-center pt-5 gap-5'>
        <input type="text" onChange={(e)=>setUsername(e.target.value)} className='border p-1 w-[200px]' placeholder='username'/>
        <input type="password" onChange={(e)=>setPassword(e.target.value)} className='border p-1 w-[200px]' placeholder='password' />
      <button className='bg-amber-400 py-2 rounded-xl px-4' type='submit'>submit</button>
      </form>
    </div>
  );
};

export default memo(Login);