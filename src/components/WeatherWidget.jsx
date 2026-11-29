import { useEffect, useState } from "react";
import axios from "axios";

function WeatherWidget() {

    const [weather, setWeather] = useState(null);

    useEffect(() => {

        axios
            .get("https://wttr.in/?format=j1")
            .then((res) => {
                setWeather(res.data.current_condition[0]);
            });

    }, []);

    if (!weather) {
        return <div className="card p-3 shadow">Loading Weather...</div>;
    }

    return (
        <div className="card shadow border-0">
            <div className="card-header bg-info text-white">
                <h5>🌤️ Today's Weather</h5>
            </div>

            <div className="card-body text-center">

                <h2>{weather.temp_C}°C</h2>

                <h5>{weather.weatherDesc[0].value}</h5>

                <p>💧 Humidity : {weather.humidity}%</p>

                <p>🌬️ Wind : {weather.windspeedKmph} km/h</p>

            </div>
        </div>
    );
}

export default WeatherWidget;