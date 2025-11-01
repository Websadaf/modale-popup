import React,{useState} from 'react'
import { FaEye, FaRegEyeSlash } from "react-icons/fa6";
// import './popups/password.css'
import './popup.css'

function popup() {
    const [text, setText] = useState(false) 
     const [Show , setShow]= useState(true)
    
    const tooglePassword=() =>{
      
      setShow(!Show)
    }
    
    
  return (
    <div>
      <div className="popoup">   
           <button className='btn' onClick={()=>setText(true)}>Open PopUP</button>
      {
        
        text &&
        <div className="pop">
         
        
      
        <div className="up">
           <button onClick={()=>setText(false)}>X</button>
          
          <div className="rap" style={{display:'flex', justifyContent:'space-between'}}>
          
         
          
            <div className="sign">
            
         
          <h1>Sign In</h1> 
          
            <input type={Show ? 'Name' : 'text'} placeholder='User Name or Email'></input>
              
                 
          
                 <div className="icon">
                <input type={Show ? 'password' :'text'}  placeholder='Password'></input>
      
         
             </div>   
                 <div className="icon">
                <input type={Show ? 'password' :'text'}  placeholder='Confirm Password'></input>
               
      
          {
            Show ? < FaEye onClick={tooglePassword} /> : <FaRegEyeSlash onClick={tooglePassword} />
          }
          
    
             </div>
             
          
             </div>
             
          
          </div>
          
          </div>
          </div>


      
        
     
      
      }
    </div>
     </div>

  )
}

export default popup

  