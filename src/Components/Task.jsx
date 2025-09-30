import React, { useState } from 'react'
import Form from 'react-bootstrap/Form';
import { MDBBtn } from 'mdb-react-ui-kit';

import { MDBInput } from 'mdb-react-ui-kit';

function Task() {
  const [temp,setTemp] =useState({
    temparature:"",
    method:""
  })
  const [result,setResult] = useState(null)

  const {temparature,method}=temp 



  const handleSubmit=async()=>{
    console.log(temp);
    let conversonResult=null
    if(method==1){
      conversonResult = (parseFloat(temparature) * 9/5) + 32;
      console.log(conversonResult);
      setResult(`${conversonResult.toFixed(2)} °C`);
    
      

    }else if(method==2){
      conversonResult= (parseFloat(temparature) - 32) * 5/9;
      console.log(conversonResult);
      setResult(`${conversonResult.toFixed(2)} °f`);
      
    }else{
      alert("please fill the form")
    }
    
  }

  const HandleReset=async()=>{
    setTemp({temparature:"",method:""})
    setResult(null)

  }
  return (
    <div>
      <div >
        <h1 style={{textAlign:'center',marginTop:'80px',color:'black',fontSize:'30px',fontWeight:'bolder'}}>Temperature Converter</h1>
        <div style={{width:'500px',height:'400px',backgroundColor:'green',marginLeft:'400px',marginTop:'1px'}}>
        <div style={{margin:'30px'}}> <br /><br />
        <MDBInput  value={temparature} onChange={e=>setTemp({...temp,temparature:e.target.value})} style={{backgroundColor:'white'}} label="Enter temparature" id="form1" type="text"   /> <br /> <br />
        <Form.Select value={method} onChange={e=>setTemp({...temp,method:e.target.value})} style={{backgroundColor:'white'}} aria-label="Default select example">
      <option>select Unit</option>
      <option value="1">Celsius</option>
      <option value="2">Fahrenheit</option>
    
    </Form.Select>
<div style={{marginTop:'50px'}}>
<div style={{display:'flex',justifyContent:'space-around'}}>
<MDBBtn onClick={handleSubmit}> submit</MDBBtn>
<MDBBtn onClick={HandleReset}>Reset</MDBBtn>
</div>
</div>
      
       
       
        </div>

        <div style={{textAlign:'center'}}>
        <p style={{fontSize:'20px',color:'black'}}>Result: {result }</p>
        </div>
        </div>
      </div>
    
    
    </div>
  )
}

export default Task
