import { useState } from "react";
import "./App.css";

function App() {
  let [city, setCity] = useState("");
  let [wDetails, setWdetails] = useState();
  let [isLoading, setIsLoading] = useState(false);
  let getData = (event) => {
    setIsLoading(true);
    fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=751d66e130befad396405dc13796a57c&units=metric`,
    )
      .then((res) => res.json())
      .then((finalRes) => {
        if (finalRes.code == "404") {
          setWdetails(undefined);
        } else {
          setWdetails(finalRes);
        }
        setIsLoading(false);
      });
    event.preventDefault();
    setCity("");
  };

  return (
    <>
      <div className="outerDiv">
        <div className="innerDiv">
          <h1>Simple Wheather App</h1>
          <form onSubmit={getData}>
            <input
              type="text"
              class="input"
              placeholder="city name"
              value={city}
              onChange={(e) => setCity(e.target.value)}
            />
            <button>Submit</button>
          </form>
          <div className="box">
            <div>
              <div className={` ${isLoading ? "loading" : ""}`}></div>
            </div>
            {wDetails !== undefined ? (
              <>
                <h3>
                  {wDetails.name}
                  <span> {wDetails.sys.country}</span>
                </h3>
                <h2>{wDetails.main.temp}</h2>
                <img
                  src={`http://openweathermap.org/img/w/${wDetails.weather[0].icon}.png`}
                />
                <p>{wDetails.weather[0].description}</p>
              </>
            ) : (
              "No Data"
            )}
          </div>
        </div>
      </div>
    </>
  );
}

export default App;
