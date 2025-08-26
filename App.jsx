import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import StudentCard from './comp/prop/index.jsx'
import Studentdetails from './students/practice.jsx'
import Stdata from './list and keys/index.jsx'
import {Component} from "react"
import Palat from './states/index.jsx'
import Counter from './mount/index.jsx'
import Clock from './clock/index.jsx'
import Stopwatch from './stopwatch/index.jsx'
import Incre from './counter/index.jsx'
import Calculator from './calci/index.jsx'
import Faqs from './hooks'
import Login from './onchange'




const sdata=[
  {
    id:1,
    name:"vinay",
    age:26,
    isstu:true
  },
  {
    id:2,
    name:"chandu",
    age:26,
    isstu:true
  },
  {
    id:3,
    name:"kalyan",
    age:26,
    isstu:true
  },
  {
    id:4,
    name:"malli",
    age:26,
    isstu:true
  },
  {
    id:5,
    name:"palli",
    age:26,
    isstu:true
  },
  {
    id:6,
    name:"vijay",
    age:26,
    isstu:true
  },
  {
    id:7,
    name:"sai",
    age:26,
    isstu:true
  },
  {
    id:8,
    name:"kiran",
    age:26,
    isstu:true
  }
]




   

{/*<div>
  <StudentCard name="vinay vanga" age={27} isstudent={true}/>
  <StudentCard name="vinay " age={26} isstudent={false}/>
  <StudentCard name="chandu" age={27} isstudent={false}/>
</div>
  
 
 <div>
  <Studentdetails address="moosapet" contact={456123789} fee={false}/>
  <Studentdetails address="bharath nagar" contact={456123789} fee={true}/>
  <Studentdetails address="erragadda" contact={96385274} fee={false}/>
  <Studentdetails />
  </div>
*/ }
    

  

{/*
class App extends Component{

  render(){
    return(
      <div>
        <ul>
          {
            sdata.map((stu)=>(
              <li key={stu.id}>
                <Stdata 
                name={stu.name}
                age={stu.age}
                isstu={stu.isstu} />

              </li>

            ))
          }
 
        </ul>
      </div>
    )
  }


} */}




{/* 
class App extends Component{
  state={
    isShow:true
  }

ondelBtn=()=>{
  this.setState({
     isShow:!this.state.isShow

  }) 
}


  render(){
    return(
      <div>
        <button onClick={this.ondelBtn}>del</button>
      </div>

  )
  }
}*/}



{/* 
lass App extends Component{

  state={
    isShow:true
  }

  togglebtn=()=>{
    this.setState({
      isShow:!this.state.isShow
  })
  }

 render(){
  const {isShow}=this.state
  console.log(this.state.isShow)
    return(
      <div className="maindiv">

        <button className='btn' onClick={this.togglebtn} >{isShow?"Hide":"Show"}</button>

        {isShow &&<Clock/>}

      </div>
    )
}
}
*/}






{/*
class App extends Component{

  render(){
    return(

      <div className='appdiv'>

        <Stopwatch/>

        

      </div>
    )
  }
} */}







{/*

class App extends Component{
  render(){
    return(
      <div>
        <Palat/>
      </div>
    )
  }
}

*/}


{/* 

class App extends Component{
  render(){
    return(
      <div className='appdiv'>

        <Incre/>

      </div>
    )

  }
}
*/}


{/*

class App extends Component{
  render(){
    return(
      <div className='appdiv'>

        <Calculator/>

               

      </div>
    )
  }
}
*/}


{/*

function App(){

  return(
    <div className='appdiv'>
      
      <Faqs/>

    </div>
  )
}
*/}



function App(){
  return(
    <div className='appdiv'>

<Faqs/>
    </div>
  )
}




{/*
function App(){
  return(
    <div className='appdiv'>
      <Login/>
    </div>
  )
}
 */}







 export default App
