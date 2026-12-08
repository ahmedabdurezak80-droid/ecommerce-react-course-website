import { useState } from "react";


function MyComponents() {
      const [name, setName] = useState("guest");
      const [count, setCount] = useState('');
      const [comment, setComment] = useState("");
      const [payment, setPayment] = useState("");
      const [shipping, setShipping] = useState("");

      function handleNameChange(event){
            setName(event.target.value);
      }
      function handleCountChange(event) {
            setCount(event.target.value);
      }
      function handleCommentChange(event) {
            setComment(event.target.value);
      }
      function handlePaymentChange(event){
            setPayment(event.target.value);
      }

      function handleShippingChange(event) {
            setShipping(event.target.value);
      }

      return (
            <>
            <div>
                        <input type="text" value={name} onChange={handleNameChange} />
                        <p>name: {name}</p>
                        <input type="number" value={count} onChange={handleCountChange} />
                        <p> quantity: {count}</p>
                        <textarea type="text-area" value={comment} onChange={handleCommentChange} placeholder="Enter delivery instruction" />
                        <p> comment: {comment}</p>
                        <select type="select the payment" value={payment} onChange={handlePaymentChange}>
                              <option value="">select payment</option>
                              <option value="Ebirr">Ebirr</option>
                              <option value="TelBirr">TelBirr</option>
                              <option value="M-Pess">M-Pess</option>
                        </select>
                        <p>payment: {payment}</p>

                        <label>
                              <input type="radio" value="Pick Up" checked={shipping === "Pick Up"} onChange={handleShippingChange}/>
                              Pick Up
                        </label>
                        <label>
                              <input type="radio" value="Delveiry" checked={shipping === "Delveiry"} onChange={handleShippingChange}/>
                              Delveiry
                        </label>
                        <p>shipping: {shipping}</p>

                        
                        
            </div>
            </>
      )
}

export default MyComponents;