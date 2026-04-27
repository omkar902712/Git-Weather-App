import React, { useState } from 'react';
import axios from 'axios';

const WeatherPage = () => {
  const [city, setCity] = useState('');
  const [weatherData, setWeatherData] = useState();
  
  const handleCity = (e) => {
    setCity(e.target.value);
  }

  const fetchWeather = async () => {
    try {     
      const response = await axios.get(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${'9ae2200eb82722de0ffc52f3ea098a71'}`);
     
     // setWeatherData(response.data);

      console.log(response);

      setWeatherData(response);
    }

    catch (error) {
      console.error("Error fetching weather data:", error);
    }
  }

  return (
    <div className='container text-center'>
      <div className='row'>
        <div className='col-sm-3'> </div>

        <div className='col-sm-6 alert alert-success mt-5'>
          <h1> Weather App</h1>

          <br/> <br/>

          <input type="text" placeholder='Enter City Name'
            value={city} onChange={handleCity} />

          <br/> <br/>

          <button onClick={fetchWeather}> 
            Check Weather 
          </button>
          
          {weatherData &&
            <div className='mt-5'>
              <h1> {weatherData.data.name} </h1>
              <h2> Temp Is : {weatherData.data.main.temp} </h2>
              <h2> Desc : {weatherData.data.weather[0].description} </h2>
            </div>
          }           
                    
        </div>

        <div className='col-sm-3'> </div>
      </div>     
    </div>
  );
};

export default WeatherPage;