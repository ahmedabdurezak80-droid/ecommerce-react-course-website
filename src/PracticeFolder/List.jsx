
import { useState } from "react";

function ListFood() {
      const [foods, setFoods] = useState(['Apple', 'Mango', 'Banana']);
      function handleAddFood() {
            const newFood = document.getElementById("inputId").value;
            document.getElementById("inputId").value = '';
            //console.log(newFood);
            setFoods( f => [...f, newFood]);
      }

      function handleRemoveFood(index) {
            setFoods(foods.filter((_, i) => i !== index));
      }

      return (
            <div>
                  <h2>List of Foods</h2>
                  <ul>
                        {foods.map(food, index => <li key={index} onClick={() => handleRemoveFood(index)}>{food}</li>)}
                  </ul>
                  <input type="text" id="inputId"placeholder="Enter Food..." />
                  <button onClick={handleAddFood}>Add Food</button>
                  
            </div>
      )
}

export default ListFood