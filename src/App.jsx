

import { useEffect, useRef, useState } from 'react';
import './App.css'
import { FaSearch } from "react-icons/fa";
import { WiHumidity } from "react-icons/wi";
import { FaWind } from "react-icons/fa";

function App() {

  const inputRef = useRef();
    
const [weatherData, setWeatherData] = useState(false);

  const fetchWeather = async (city) => {

    if (city === "") {
      alert("Enter city Name");
      return;
    };

    try {

   const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${import.meta.env.VITE_MY_API}`

   const response = await fetch(url);
   const data = await response.json();
   if (!response.ok) {
    alert(data.message)
    return;
   }
   
   console.log(data);
     
        setWeatherData( {
          humdity: data.main.humidity,
          wind: data.wind.speed,
          temperature: Math.floor(data.main.temp),
          name: data.name,
          icon: data.weather[0].icon,
          des: data.weather[0].main,

        } )

    } catch (error) {
      console.log("something went wrong")

    }
    


  };

  useEffect ( () => {
    fetchWeather("london");

  },[])
  

  return (
    <div className=' min-h-screen text-gray-900 antialiased 
     gap-y-8  '> 
     <div className='max-w-3xl mx-auto px-6 py-10 bg-linear-to-bl from-violet-500 to-fuchsia-500 rounded-lg h-full w-auto'>
      
      <header><h1 className='text-4xl text-white text-center mb-8  head'>WEATHER APP</h1></header>

      <section className='flex items-center justify-center '>
      <div className='search-box'> 
        <input className='bg-white rounded-full shadow-lg h-12 w-auto  search-input' type='text' ref={inputRef} placeholder='Search'></input>
        <button onClick={() => fetchWeather(inputRef.current.value)}
          className='search-icon '><FaSearch size={40} /></button>
       
       </div>
     
     </section>
   
       { weatherData? <>
       <main>
     <div><img src={`https://openweathermap.org/img/wn/${weatherData.icon}@2x.png`}></img></div>
     <div className='text-center text-white text-4xl md:text-5xl tem'>
      <p>{weatherData.temperature}&deg;C</p>
      <p>{weatherData.name}</p>
     </div>
     </main>

     <footer className=' flex items-center justify-between text-2xl md:text-3xl'>

     
      <div className=' flex flex-col items-center justify-center text-center text-white   '>
        <WiHumidity size={70} />
        <span className='md:text-lg'>{weatherData.humdity}%
          <span className='text-sm md:text-lg'>Humidity</span>
        </span>
        
        </div>
        

      <div className=' flex flex-col items-center justify-center text-white '>
        <FaWind size={70} />
        <span className='md:text-lg'>{weatherData.wind}
          <span className='text-sm md:text-lg'>Wind speed</span>
        </span>
        
        
        
      </div>
     
     </footer>
     
    </> : <></> }
     </div>

    </div>
       ) 
  
}


export default App
