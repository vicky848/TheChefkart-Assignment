
import './index.css'

const DishCard = (props) => {

    // destructuring props
  const {dishesDetails, isAdded, dish , onToggle,  expandedDishId, setExpandedDishId} = props

  const {id,mealType, type, description, image ,name , category, ingredients} = dishesDetails
  

    // check if current dish is expanded or not
      const isExpanded = expandedDishId === id;


        // toggle expand / collapse for ingredients
const onViewIngredients = () => {
  setExpandedDishId(isExpanded ? null : id);

}



  // prepare ingredients text (string or object both handled)

  const ingredientsText = ingredients
    .map((ing) =>
      typeof ing === "string" ? ing : `${ing.name} (${ing.quantity})`
    )
    .join(", ")





   const previewText = ingredientsText.slice(0, 20) + (ingredientsText.length > 20 ? "..." : "")


  return (
    <li className='list-item'>
      <div className={`dish-card ${isAdded ? "added" : ""}`}>
        <img
        src={image ? image: category.image}
        alt={name}
        className='dish-img'


        />
        <div className='dish-info'>
         <h3 className='list-heading'>{name}</h3>
         <p className='list-description'>{description}</p>
         <p>
               
               {ingredients && ingredients.length > 0 && (
            <p className='ingredient-item'>
              <strong className='ingredient'>Ingredients:</strong>
               {isExpanded ? ingredientsText : previewText}


              {ingredients.map((ing, idx) =>
                typeof ing === "string"
                  ? ing
                  : `${ing.name} (${ing.quantity})`
              ).join(", ")}
               <div>
             {
              ingredientsText.length > 20 && (
                 <button  className = "button-view-more"onClick={() => onViewIngredients()}>
             {isExpanded ? "Show Less" : "View More..."}
          </button>
              )
             }
           </div>
            </p>
            
          )}
          
       <span>{mealType}| </span> <span>{type}</span>

         </p>
       <div className='button-action'>
          <button className='add-button'
          
          onClick={() =>onToggle(dish)}
      
          
          
          >
            Add
          
          </button>
        
       </div>

        </div>

      </div>
      
    </li>
  )
}

export default DishCard
