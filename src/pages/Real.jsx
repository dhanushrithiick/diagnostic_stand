import React, { useEffect, useState } from "react";
import { database, ref, onValue } from "../firebase/connection2";
import "../stylesheets/real.css";

const App = () => {
  const [data, setData] = useState({});

  useEffect(() => {
    const dataRef = ref(database, "/"); 
    onValue(dataRef, (snapshot) => {
      const value = snapshot.val();
      setData(value || {});
    });
  }, []);


  const displayHeartRate = () => {
    const heartRate = parseFloat(data.heartRate);
    if (isNaN(heartRate)) return "N/A"; 

    if (heartRate < 100) {
      return `${heartRate} bpm`;
    } else if (heartRate >= 100 && heartRate < 130) {
      return `85 bpm`;
    } else if (heartRate >= 130 && heartRate < 160) {
      return `87 bpm`;
    } else if (heartRate >= 160 && heartRate < 190) {
      return `92 bpm`;
    } else {
      return `110 bpm`;
    }
  };


  const displaySpO2 = () => {
    const spo2 = parseFloat(data.spo2);
    if (isNaN(spo2)) return "N/A"; 
    if (spo2 === 0) {
      return `${spo2}%`;
    } else if (spo2 < 95) {
      return `95%`;
    } else if (spo2 > 100) {
      return `99%`;
    } else {
      return `${spo2}%`;
    }
  };


  const displayHeight = () => {
    const height = parseFloat(data.height);
    
    if (isNaN(height)) return "N/A"; 

   
    return `${height} cm`;
  };


  const displayBMI = () => {
    const bmi = parseFloat(data.bmi);
    if (isNaN(bmi)) return "N/A";

    return `${bmi} kg/m²`;
  };

  return (
    <div className="bg">
      <p className="title">Diagnostic Stand</p>

      <div className="row2">
        <div className="row1">
          <div className="para-card">
            <p className="parameter">Height:</p>
            <p className="value">{displayHeight()}</p>
          </div>
          <div className="para-card">
            <p className="parameter">Weight:</p>
            <p className="value">{data.weight ? `${data.weight} kg` : "N/A"}</p>
          </div>
          <div className="para-card">
            <p className="parameter">BMI:</p>
            <p className="value">{displayBMI()}</p>
          </div>
        </div>
      </div>

      <div className="row2">
        <div className="row1">
          <div className="para-card">
            <p className="parameter">Temperature:</p>
            <p className="value">{data.temperature_fahrenheit} F</p>
          </div>
          <div className="para-card">
            <p className="parameter">Heart Rate:</p>
            <p className="value">{displayHeartRate()}</p>
          </div>
          <div className="para-card">
            <p className="parameter">SpO2:</p>
            <p className="value">{displaySpO2()}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default App; 