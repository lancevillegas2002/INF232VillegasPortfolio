import { useState } from 'react'
import './App.css'
import me from './assets/me.jpg'

function App() {

  return (
    <>
    <div>
      <img src = {me} style= {{width:250, height:300}}/> 
      <h1>Hello My Name is Lance Villegas</h1>
      <p>I am a 23 years old I.T. Student</p>

      <div className = "cards">
        <div className = "interests">
          <p style = {{color:"white", fontSize:25}}>My Interests are:</p>
          <p>Playing Games</p>
          <p>Going to the gym</p>
          <p>Doing any physical activities</p>
          <p>Tinkering</p>
          <p>Food</p>
          <p>COFFEE</p>
        </div>

        <div className = "skills">
          <p style = {{color:"orangered", fontSize:25}}>What I've used in my Projects:</p>
          <p>Javascript</p>
          <p>CSS</p>
          <p>Python</p>
          <p>Firebase</p>
          <p>MongoDB</p>
          <p>MySQL</p>
          <p>PHP</p>
          <p>Supabase</p>
        </div>
      </div>
    </div>
    </>
  )
}

export default App
