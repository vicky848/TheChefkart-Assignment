
import { useParams, } from 'react-router-dom'
import dishes from '../../data/mockDishes'
import './index.css'

 function IngredientPage() {

  // useParams() call
 const {id} = useParams



 const dish = dishes.find((item)=> item.id === parseInt(id)) 
   if (!dish) return <p>Dish not found</p>
  return (
    <div className='indredient-container '>
         <h2>{dish.name}</h2>
      <p>{dish.description}</p>

      <h3>Ingredients:</h3>
      <ul>
        {dish.ingredients.map((ing, index) => (
          <li key={index}>
            {ing.name} – <strong>{ing.quantity}</strong>
          </li>
        ))}
      </ul>

    


      
    </div>
  )
}

export default IngredientPage