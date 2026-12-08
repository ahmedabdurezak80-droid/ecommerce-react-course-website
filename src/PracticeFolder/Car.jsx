import { useState } from "react";

function CarList() {
      const [cars, setCars] = useState([]);
      const [carsYear, setCarsYear] = useState();
      const [carsMake, setCarsMake] = useState("");
      const [carsModel, setCarsModel] = useState("");

      function handleAddCar() {
        const newCars = { year: carsYear,
                         make: carsMake,
                         Model: carsModel
                        }
                        setCars(c => [...c, newCars]);             
                        console.log(cars)

      setCarsYear(new Date().getFullYear());
      setCarsMake("");
      setCarsModel("");

      }

      function handleYearChange(event) {
            setCarsYear(event.target.value);
      }

      function handleMakeChange(event) {
            setCarsMake(event.target.value);
      }
      function handleModelChange(event) {
            setCarsModel(event.target.value);
      }

      function handleRemoveChange(index) {

            setCars(c => c.filter((_, i) => i !== index));

      }


      return (
       <div>
            <h2>Car List</h2>
            
            <ul>
                  {cars.map((cars, index) => 
                  <li key={index} onClick={() => handleRemoveChange(index)}>
                       {cars.year} {cars.make} {cars.Model}
                  </li>)}

            </ul>
            <input type="number" value={carsYear} onChange={handleYearChange}/>
            <input type="text" value={carsMake} onChange={handleMakeChange} placeholder="Enter Car Make"/>
            <input type="text" value={carsModel} onChange={handleModelChange} placeholder="Enter Car Model"/>
            <button onClick={handleAddCar}>Add Car</button>
       </div>
      );


}

export default CarList;