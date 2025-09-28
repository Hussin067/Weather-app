import { useEffect, useState } from "react";
import { MapContainer, Marker, Popup, TileLayer, useMap } from "react-leaflet";
import "leaflet/dist/leaflet.css";

 function BoxContainer({ children }) {
    // return a <div> with classes: "container start-align"
    // Inside the div, insert the children elements
    return <div className="container start-align">


        {children}
    </div>
}

function PageLayout({ children }) {
    // return a <div> with class: "layout"
    // Inside the div, insert the children elements
    return <div className="layout">

        {children}

    </div>
}

function Title({ titleText, children }) {
  // return a <p> with class: "title"
  
  // Inside the p, insert the children elements
  return <p className="title">
    {titleText}
    {children}
  </p>
}

function Section({ title = "", children }) {
    // Add the classes "start-align full-width flex" to the <div> element
    // children are already added. use this as reference for the other components
    // the <hr> element is just a horizontal separator - don't need to change it
  return (
    <div className="start-align full-width fle">
      <p className="section-title">{title}</p>
      {children}
      <hr style={{  margin: "2rem 0 1rem 0", width: "80%", justifySelf: "center", opacity: 0.3 }} />
    </div>
  );
}

function TextInput({ onTextSubmit }) {
    // Create a state named textInput with default value: "" (an empty string)
    const [textInput, setTextInput] = useState("")

  function handleSubmit() {
    // Read this, but don't worry if it doesn't make sense!
    // If there's an error, it should clear after you created state above
    if (onTextSubmit) onTextSubmit(textInput);
  }

    // Inside the <div>, add an <input> element with the following attributes:
    // type: "text"
    // placeholder: "Khobar"
    // onChange: {(e) => setTextInput(e.target.value)}
  return (
    <div className="text-input-container">
      {/* ADD <input> BELOW*/}
      <input type="text" placeholder="Khobar" onChange={(e) => setTextInput(e.target.value)} />
      
      {/* ADD <input> ABOVE*/}
      <button type="submit" onClick={handleSubmit}>
        Search
      </button>
    </div>
  );
}

// Putting it all together
function Project2(){
    return (
    <PageLayout>
      <Title titleText={"The App"} />
      <BoxContainer>
        <Section title="📍 Search Location">
          <TextInput />
        </Section>
        <Section title="🌍 Location Map">
            <Map>
            </Map>
        </Section>
      </BoxContainer>
    </PageLayout>
  );
}
export default Project;


function Map({ position }) {
  const sciTech = [26.3192, 50.2279];
  const IAU = [26.393371, 50.19038];
  const House = [25.352552, 49.658062];
  const Kfu = [25.3417468,49.6008766];
  
  // Find the coordinates of a special place to you on Google maps
  // Store the latitude and longitude values as an array in a variable, e.g. myPlace
  // Add a <Marker> with position set to myPlace on it
  //  with a <Popup> explaining what's at the marker!
  // const myPlace = [111, 111];
  // <Marker position={myPlace}>
  //   <Popup>☕ My favorite Coffee Shop</Popup>
  // </Marker>;
  return (
    <div className="map-container">
      <MapContainer
        center={position || sciTech}
        zoom={13}
        style={{ height: "100%", width: "100%" }}
        scrollWheelZoom={false}
      >
        <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
        <Marker position={sciTech}>
          <Popup>We are here 😊</Popup>
        </Marker>
        <Marker position={IAU}>
          <Popup>🎓 Imam Abdulrahman Bin Fahad University</Popup>
        </Marker>
        <Marker position={Kfu}>
            <Popup>
                Kfu University
            </Popup>

        </Marker>
        <Recenter latitude={position[0]} longitude={position[1]} />
      </MapContainer>
    </div>
  );
}

function WeatherDashboard({ latitude, longitude }) {
    // Create a state called weatherData with default value null
    const [weatherData , setWeatherData] = useState(null)

  // This useEffect only needs you to set the weatherData state to the data fetched below
  // and then add latitude and longitude to the dependency array
  useEffect(() => {
    async function fetchWeatherData() {
      if(!latitude || !longitude) return;
      try {
        const response = await fetch(
          `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,wind_speed_10m,weather_code,visibility,surface_pressure&timezone=auto`
        );

        if (!response.ok) {
          throw new Error("Failed to fetch weather data");
        }
        const data = await response.json();
        // Set the weather data state to the data object
        setWeatherData(data)


        
      } catch (error) {
        console.error(error);
      }
    }
    fetchWeatherData();
    // Add the latitude and longitude variables to the dependency array for useEffect
    
  }, [latitude , longitude]); // <<<< inside the []

  // create an if-statement: if weatherData is null, return null. Do not include an else-statement
  if (!weatherData) return null;

  // Use object deconstructring to extract: relative_humidity_2m, surface_pressure, temperature_2m, wind_speed_10m from the weatherData.current object
  const {relative_humidity_2m, surface_pressure, temperature_2m, wind_speed_10m} = weatherData.current;
  return (
    <div className="weather-data">
      <p>
        🌡️ Temperature <span className="temp-value">{temperature_2m + "°C"}</span>
      </p>
      <p>
        ⬇️ Pressure: <strong className="metric-value">{surface_pressure}</strong> hPa
      </p>
      <p>
        🫩 Humidity: <strong className="metric-value">{relative_humidity_2m}%</strong>
      </p>
      <p>
        🌬️ Wind Speed: <strong className="metric-value">{wind_speed_10m}</strong>{" "}
        km/h
      </p>
    </div>
  );
}

// You get this component for free 😉
function Footer({ developerName }) {
  return (
    <footer className="footer">
      Built by <span className="footer-name">{`${developerName}`}</span>
    </footer>
  );
}


function Project3() {
  // Add these coordinates for SciTech
  const sciTech = [26.3192, 50.2279];
  // latitude = first number in array
  // longitude = second number in array
  return (
    <PageLayout>
      <Title titleText={"Wether App"} />
      <BoxContainer>
        <Section title="📍 Search Location">
          <TextInput />
        </Section>
        <Section title="🌍 Location Map">
          <Map />
        </Section>
        <Section>
          ⛅ <strong className="location-name">Location</strong> Weather
          <WeatherDashboard latitude={sciTech[0]} longitude={sciTech[1]}>
            
          </WeatherDashboard>
          
        </Section>
        {/* you are the developer! Add your name in the developerName prop */}
        <Footer developerName={"Hussin"} />
      </BoxContainer>
    </PageLayout>
  );
}
// Note: You should already have a <Project> component, so make sure you don't include both  🫡
// You can edit your existing one to add the changes, or add this one and delete the one you have.
function Project() {
  const sciTech = [26.3192, 50.2279];
  // Create a cityName state, with default "Khobar" or your hometown.
  const [cityName , setCityName] = useState("Khobar")
  // Create a coordinates state, with default sciTech OR your hometown coordinates as an array, like: [23.42424, 19.92842]
  const [coordinates , setCoordinates] = useState(sciTech)


  // some changes are needed in the function, see comments inside it
  function handleTextSubmit(cityName) {
    async function getCoordinates() {
        if(!cityName) return;
      try {
        const response = await fetch(
          `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(
            cityName
          )}&count=1&language=en&format=json`
        );

        if (response.ok) {
          const data = await response.json();
          if (data.results.length < 1) return;
          // set the city state to cityName
          setCityName(cityName)
          const { latitude, longitude } = data.results[0];
          // set the coordinates state to an array containing latitude and longitude (order matters)
          setCoordinates([latitude, longitude])

        }
      } catch (err) {
        console.error(err);
      }
    }
    getCoordinates();
  }

  return (
    <PageLayout>
      <Title titleText={"The App"} />
      <BoxContainer>
        <Section title="📍 Search Location">
          {/* In TextInput, set the onTextSubmit attribute to handleTextSubmit */}
          <TextInput onTextSubmit={handleTextSubmit} />
        </Section>
        <Section title="🌍 Location Map">
        {/* In the <Map> component, set the position attribute to the coordinates state */}
          <Map position={coordinates}>

          </Map>
        </Section>
        <Section>
          <strong className="location-name">⛅ {cityName}</strong>
          {/* Change the weather dashboard to use coordinates value at index 0 for latitude */}

          {/* Change the weather dashboard to use coordinates value at index 1 for longitude */}
          <WeatherDashboard
            latitude={coordinates[0]}
            longitude={coordinates[1]}
          />
        </Section>
        <Footer developerName={"Hussin"} />
      </BoxContainer>
    </PageLayout>
  );
}

// This is a re-centering component, which will change the map's center to our current city
// To activate it, add it as a component inside <MapContainer> in the <Map> component:
// with "latitude" attribute set to position[0], and "longitude" attribute set to position[1]
// This one is also for free! No need to change code here
function Recenter({ latitude, longitude }) {
  const map = useMap();
  useEffect(() => {
    map.setView([latitude, longitude], 11);
  }, [latitude, longitude, map]);
  if (!latitude || !longitude) return null;
  return null;
};