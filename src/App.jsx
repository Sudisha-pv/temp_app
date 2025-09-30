
import { Route, Routes } from 'react-router-dom'
import './App.css'
import Task from './Components/Task'



function App() {
 
  
  return (
    <>
    <Routes>
      <Route path="/" element={<Task/>}/>
    </Routes>
    
    </>
  )
}

export default App
