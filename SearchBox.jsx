import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import "./SearchBox.css"
import { useState } from 'react';

export default function SearchBox({updateInfo}) {
      let [city, setCiy] = useState("");
      let [error, setError] = useState(false);

    const API_URL = "https://api.openweathermap.org/data/2.5/weather";
    const API_KEY = "bbc983ea6777c57d8e3f8c39ae20c87d";

    let getWeatherInfo = async () => {
        try{
             let response =  await fetch(`${API_URL}?q=${city}&appid=${API_KEY}&units=metric`);
       let jsonResponse = await response.json();
       console.log(jsonResponse);
       
        let result = {
            city: city,
            temp: jsonResponse.main.temp,
            tempMin: jsonResponse.main.temp_min,
            tempmax: jsonResponse.main.temp_max,
            humadity: jsonResponse.main.humidity,
            pressure: jsonResponse.main.pressure,
            feelslike: jsonResponse.main.feels_like,
            weather: jsonResponse.weather[0].description,

        };
        console.log(result);
        return result;
        }catch(err) {
           throw err;
        }
    };

  

    let handleChange = (evt) => {
        setCiy(evt.target.value);
    };

    let handleSubmit = async (evt) => {
        try{
            evt.preventDefault();
        console.log(city);
        setCiy("");
        let newInfo = await getWeatherInfo();
        updateInfo(newInfo);
        } catch(err) {
            console.log(true);

        }
        
    };


    return (
        <div className="SearchBox">
            <form onSubmit={handleSubmit}>
             <TextField id="city" label="City Name" variant="outlined"
             required  value={city} onChange={handleChange}/><br></br><br></br>
             <Button variant="contained" type="submit">Search</Button>
             <h3>WeatherInfo - haze </h3>
             <hr color='black'></hr>
             {error && <p color="red">No such place exist!</p>}
            </form>
           
        </div>
    )
}