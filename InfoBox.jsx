import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';
import "./InfoBox.css";
import ThunderstormIcon from '@mui/icons-material/Thunderstorm';
import SevereColdIcon from '@mui/icons-material/SevereCold';
import SunnyIcon from '@mui/icons-material/Sunny';
export default function InfoBox({info}) {
    const initialImg = "https://images.unsplash.com/photo-1641970304213-fadcccae478e?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NzF8fGR1c3R5JTIwd2VhdGhlcnxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&q=60&w=600";

    const HOT_URL = "https://images.unsplash.com/photo-1517439655387-0ca8990fb019?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTQ3fHxob3QlMjB3ZWF0aGVyfGVufDB8fDB8fHww&auto=format&fit=crop&q=60&w=600";
    const COLD_URL = "https://plus.unsplash.com/premium_photo-1671004292035-1daa72d72fa3?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OXx8Y29sZCUyMHdlYXRoZXJ8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&q=60&w=600";
    const RAIN_URL = "https://plus.unsplash.com/premium_photo-1670002344425-f274ee445f76?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MzJ8fHJhaW4lMjB3ZWF0aGVyfGVufDB8fDB8fHww&auto=format&fit=crop&q=60&w=600";
    
    return (
        <div className="InfoBox">
            <Card sx={{ maxWidth: 345 }}>
      <CardMedia
        sx={{ height: 140 }}
        image={info.humadity > 80 ? RAIN_URL: info.temp > 15 ? HOT_URL: COLD_URL }
        title="green iguana"
      />
      <CardContent>
        <Typography gutterBottom variant="h5" component="div">
          {info.city}
          {info.humadity > 80 
          ?  <ThunderstormIcon/>: info.temp > 15 
          ?  <SunnyIcon/>: <SevereColdIcon/> }
        </Typography>
        <Typography variant="body2" sx={{ color: 'text.secondary'  }}>
            <p>Temprature = {info.temp}&deg;C</p>
            <p>Humidity = {info.humadity}</p>
            <p>feels_like = {info.feelslike}&deg;C</p>
            <p>Mintemprature = {info.minTemp}&deg;C</p>
            <p>Maxtemprature = {info.maxTemp}&deg;C</p>
               <p>Weather = {info.weather}</p>
        </Typography>
      </CardContent>
    </Card>
        </div>
    );
}