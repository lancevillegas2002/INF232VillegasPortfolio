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
      
      <img src = "https://imgs.search.brave.com/7038_epUJHxQnYJv8JKTt9R54cAs0C3sM-nBIE2nR_E/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9jZG4x/LmVwaWNnYW1lcy5j/b20vc3B0LWFzc2V0/cy81M2VjNDk4NTI5/NmI0ZmFjYmUzYThk/OGQwMTlhZmJhOS9w/dWJnLWJhdHRsZWdy/b3VuZHMtMTZ2MWou/anBn"  style= {{width:300, height:200}}/>
      <img src = "https://imgs.search.brave.com/ICgPAK0IZf9k-gICgZsNOJQC6tTNpy51kkwq64kFr-Q/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9tZWRp/YS5pc3RvY2twaG90/by5jb20vaWQvMTIx/MzYxNTk3MC9waG90/by9neW0tYmFja2dy/b3VuZC1maXRuZXNz/LXdlaWdodC1lcXVp/cG1lbnQtb24tZW1w/dHktZGFyay1mbG9v/ci5qcGc_cz02MTJ4/NjEyJnc9MCZrPTIw/JmM9V3lQeEx4cGZk/OVBpNmwwQk15V3Nx/cnJaSWlfU3JNbWdU/dFluOGswOHFRST0"  style= {{width:300, height:200}}/>
      <img src = "https://imgs.search.brave.com/8GJ3IYHGBRkp1Pc8N1y1JohVGsnPc_83FxSLtE58_G8/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9wcmV2/aWV3LnJlZGQuaXQv/dGhlLWdyZWF0ZXN0/LXRlY2huaWNpYW4t/dGhhdC1ldmVyLWxp/dmVkLXYwLXNuYXk1/d3lpYW5qZDEuanBl/Zz93aWR0aD02NDAm/Y3JvcD1zbWFydCZh/dXRvPXdlYnAmcz02/NGM4MGU1ZGNlZTIw/ZGIxZGM0MDBjNzY3/ODIyMjIzZDQ2ZTdj/MjFk"  style= {{width:300, height:200}}/>
      <img src = "https://imgs.search.brave.com/eebd51ATA_fEB-pMTTl-eTXPTgoFaMExYazTDN4rqYg/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9jZG4u/Y29ybmVyLmluYy9w/bGFjZS1waG90by9B/VENETmZVVVZUUjEx/RVQ5U1AwQ0RQdmot/eVVBUnY3cWRfc3R3/X21EenBuREloVW40/dmVpVjVaSjhWT1ds/LXlsd0hLWmxGcDdz/SkV3a25QSHhjOTlW/UG85V01SSldCR0hD/RmtUeDA1ZWlfQzBf/ZkREcFJUSDU1VDFu/RGIza2o3MW43VjdG/UHNEbDYybXA3cnYx/M0lHUW1uOHJLUUlO/R01SYnVUeG8zSnNS/UGpxdUpQYjNlellM/RW5LV0ZpbC1XbU9a/SWV6WUt4dmVwU212/QVRHYkhYN3JOeVgw/T3pkMmVzSy1qLXhB/VGJWU2R1cjB5b2JD/Z205Sk5IUjJYV2Ju/aHBTN0dmcmZrdVUz/d2NqQ3d0NGlwTGMx/LXFrZFQ4anFHYzM3/eFFYLTZ0N0Q4YllL/OWNfeTExcFU0ZlJD/WVlEVGx2aUZCbDRC/NWtUWlpWa1pWTWlN/ai1Tb1c4cE0xRDla/YUQxRkdvelFtbzF1/c0tHZFVURUViUmRp/Tk5jVG9fcDJubVgz/NXlEY0ozWEVHOWRM/RGxZZjZqVHliY1Rp/SGRfZUZIN0c3WHVZ/YVFZTDk0QjFYTjZU/VEl2MlVTOF9WZVkt/V2J0WmcuanBlZw"  style= {{width:300, height:200}}/>
      <img src = "https://imgs.search.brave.com/cfSHWuoWkqMuwGCA35q7jy-7CNZC7_IdVVRqPy-VZkI/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly91cGxv/YWQud2lraW1lZGlh/Lm9yZy93aWtpcGVk/aWEvY29tbW9ucy9m/L2YwL1BpY2t1cF9D/b2ZmZWVfYXRfdGhl/X0dhaXNhbm9fQ291/bnRyeV9NYWxsXygy/MDI0LTAxLTI0KS5q/cGc"  style= {{width:300, height:200}}/>

      <div className = "cards">
        <div className = "interests">
          <p style = {{color:"white", fontSize:25}}>My Interests are:</p>
          <p>Playing Games</p>
          <p>Going to the gym</p>
          <p>Doing any physical activities</p>
          <p>Tinkering with tech</p>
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

    <img src = "https://imgs.search.brave.com/qBOVJRNlCoI2Eeei7rwzQh2keR_Z1re6ELccTkJo_hU/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly93YWxs/cGFwZXJhY2Nlc3Mu/Y29tL2Z1bGwvOTQ0/NTY3OC5qcGc"  style= {{width:300, height:200}}/>
    <img src = "https://imgs.search.brave.com/e_V9OzaY9RLtEICk3VZ5yRpQ1E16QhrvprvaYy-04nA/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9ibHVl/c2hlbGx0ZWNoLmNv/bS9tZWRpYS8yMDIx/LzA1L3B5dGhvbi1k/amFuZ28tMTAyNHg1/NzYuanBn"  style= {{width:300, height:200}}/>

    </div>
    </>
  )
}

export default App
