import { useCallback, useEffect, useRef, useState } from 'react'

function App() {
  const [length, setLength] = useState(8)
  const [numberAllowed ,setNumberAllowed] = useState(false)
 const [charAllowed ,setCharAllowed] = useState(false)
 const [password ,setPassword] = useState("")
 const passwordGenerator = useCallback(()=>{
  let pass=""
  let str="qwertyuiopQWERTYUIOP"
  if(numberAllowed) str += "12356790"
  if(charAllowed)str +="!@#$%^&*(){}?/"
  for(let i=1;i<=length;i++){
    let char = Math.floor( Math.random()*str.length+1);
       pass+=str.charAt(char);


  }
  setPassword(pass);
 },[length,numberAllowed,charAllowed,setPassword]);
 useEffect(()=>{
  passwordGenerator()
 },[length,numberAllowed,charAllowed,passwordGenerator])

 const copyPasswordToClipBoard = useCallback(()=>{
  passwordRef.current?.select()
  //select range from the password
  passwordRef.current?.setSelectionRange(3,9)
  window.navigator.clipboard.writeText(password);
 },[password]) 
 //useRef Hook
 const passwordRef = useRef(null)
  return (
    <>
    
    <div className="w-full max-w-md mx-auto shadow-md rounded-lg px-4 py-3 my-8 bg-gray-800 text-orange-500">
          <h1 className='text-center text-white'>Password Generator</h1>
        <div className="flex shadow rounded-lg overflow-hidden mb-4">
        <input type="text" name="" id="" value={password} className='outline-none w-full py-1 px-3' readOnly
        ref={passwordRef}/>
        <button type=""className='outline-none  text-white bg-blue-500 py-3 px-0.5 shrink-0'  onClick={ copyPasswordToClipBoard}>copy</button>
      </div>
      <div className='flex text-sm gap-x-2 '>
        <div className='flex items-center gap-x-1'>
          <input type ="range" min={6} max={55} value={length} className='cursor-pointer' onChange={(e)=>{setLength(e.target.value)}}/>
          <label>length:{length }</label>

        </div>
        <div className='flex items-center gap-x-1'>
          <input type="checkbox" defaultChecked={numberAllowed} id="numberInput" onChange={()=>{setNumberAllowed(prev => !prev)}}/>
             <label>Numbers</label>
        </div>
      <div className='flex items-center gap-x-1'>
          <input type="checkbox" defaultChecked={charAllowed} id="charInput" onChange={()=>{setCharAllowed(prev => !prev)}}/>
             <label>Characters</label>
        </div>
      
      </div>
    </div>
    </>
  )
}

export default App
