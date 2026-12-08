import { useState } from "react";

function MyColor() {

      const [ color, setColor] = useState("#a33434");

      function handleChangeColor(event)  {
            setColor(event.target.value);
      }
      return (
            <div className="container">
                  <h1>Color Picure</h1>
                  <div className="display" style={{backgroundColor: color}}>
                        <p>color you Selected: {color}</p>
                  </div>
                  
                  <label htmlFor="input-lab">select color</label><br></br><br></br>
                  <input type="color" value={color} onChange={handleChangeColor} id="input-lab"/>
            </div>
      )
}
export default MyColor;