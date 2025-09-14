import './index.css'

 function Filter({ vegOnly, setVegOnly, nonVegOnly, setNonVegOnly }) {
  return (
    <div className='filter-container'>
        <label>
            <input
            type='checkbox'
            checked = {vegOnly}
            onChange={() => setVegOnly(!vegOnly)}
            
            />
            Veg
        </label>

       
        <label>
            <input
            type='checkbox'
            checked = {nonVegOnly}
            onChange={() => setNonVegOnly(!nonVegOnly)}
            
            />
            Non-Veg
        </label>
      
      
    </div>
  )
}

export default Filter