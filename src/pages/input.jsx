import "../stylesheets/input.css";
import { useState } from "react";
import { useNavigate } from "react-router-dom"; // Import useNavigate

function Input() {
  const [inputValue, setInputValue] = useState("");
  const navigate = useNavigate(); // Hook for navigation

  const handleChange = (event) => {
    setInputValue(event.target.value);
  };

  const handleSubmit = () => {
    if (inputValue.trim() === "") {
      alert("Input cannot be empty!");
    } else {
      // Navigate to Display page and pass inputValue as state
      navigate("/display", { state: { id: inputValue } });
    }
  };

  return (
    <div className="content">
      <div className="container10">
        <div className="container">
          <p className="placeholder">Enter Id</p>
          <input
            type="text"
            value={inputValue}
            onChange={handleChange}
            className="inputbox"
          />
          <button className="button" onClick={handleSubmit}>
            <div className="b-text">
              <p>Fetch details</p>
            </div>
          </button>
        </div>
      </div>
    </div>
  );
}

export default Input;
