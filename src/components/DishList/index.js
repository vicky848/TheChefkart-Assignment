import { useState } from 'react'
import './index.css'

import DishCard from '../DishCard'

// DishList component - list of all dishes
const DishList = ({dishes, selectedCategory, searchTerm,vegOnly, nonVegOnly, selectedDishes, setSelectedDishes}) => {

  
  const [expandedDishId, setExpandedDishId] = useState(null);




// dishes filter 

  const filteredDished = dishes.filter((dish) => {
// category filter 

if(dish.mealType !== selectedCategory) return false


// search filter 
if (searchTerm && !dish.name.toLowerCase().includes(searchTerm.toLowerCase())){
  return false
}


// nonveg and veg filter

if(vegOnly && dish.type !== "VEG") return false 

if (nonVegOnly && dish.type !== "NON-VEG") return false



return true



  })




// handle dish selection

const handleToggle = (dish) => {
  // if dish already selected  remove
  if(selectedDishes.find((d) => d.id === dish.id)){
    setSelectedDishes(selectedDishes.filter((d) => d.id !== dish.id))
  } else {

     // else add new dish
   setSelectedDishes([...selectedDishes, dish])
  }

}





  return (

    <div className='dishlist-container'>
      <ul className='dish-list-ul-containert'>
        {filteredDished.map((dish) => (
          <DishCard 
            key={dish.id} 
             dish={dish}
            dishesDetails={dish} 
            isAdded={!!selectedDishes.find((d) => d.id === dish.id)} 
            onToggle={handleToggle}
            expandedDishId={expandedDishId}
            setExpandedDishId={setExpandedDishId}
            
          />
        ))}
      </ul>
        
      
    </div>
  )
}

export default DishList
