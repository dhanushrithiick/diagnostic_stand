{/*import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom"; // Import useLocation
import { db } from "../firebase/connection";
import { doc, getDoc } from "firebase/firestore";
import "../stylesheets/display.css";

function Display() {
  const [documentData, setDocumentData] = useState(null);
  const location = useLocation(); // Get the state from navigation
  const id = location.state?.id || "default-id"; // Extract ID (fallback if not provided)

  useEffect(() => {
    const fetchData = async () => {
      if (!id) return; // Ensure ID is available

      try {
        const docRef = doc(db, "vitals", id); // Use dynamic ID
        const docSnap = await getDoc(docRef);

        if (docSnap.exists()) {
          setDocumentData(docSnap.data());
        } else {
          setDocumentData(null);
        }
      } catch (error) {
        console.error("Error fetching document:", error);
      }
    };

    fetchData();
  }, [id]); // Re-run when ID changes

  return (
    <div className="dcontainer">
      {documentData ? (
        <div className="details">
         <p>Height: {documentData.height} cm</p>
          <p>Weight: {documentData.weight} Kg</p>
          <p>BMI: {documentData.BMI} Kg/m²</p>
          <p>SpO2: {documentData.SPO2} %</p>
          <p>Temperature: {documentData.temperature} °F</p>
          <p>Heart Rate: {documentData.heartrate}</p>
        </div>
      ) : (
        <p>No data found for ID: {id}</p>
      )}
    </div>
  );
}

export default Display;*/}
