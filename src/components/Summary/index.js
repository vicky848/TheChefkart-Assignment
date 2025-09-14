import './index.css'

// A summary component has been created that will show the selected dishes

function Summary({ selectedDishes, onRemove }) {
  return (
    <div className='summary-container'>
      <p>Total Selected: {selectedDishes.length}</p>

      <div className='summary-section'>
        <h3>Your Dishes</h3>
        <ul>
           {/* Here the soldestdishes array is mapped to each dish displayed in the list */}
          {selectedDishes.map((dish) => (
            <li key={dish.id}>
               <span>{dish.name}</span>


              <button  className = "remove-btn"onClick={() => onRemove(dish)}>Remove</button>
            </li>
          ))}
        </ul>
      </div>

      <button className="continue-btn">Continue</button>
    </div>
  )
}

export default Summary
