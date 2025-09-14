import { useState } from 'react'
import DishList from '../../components/DishList'
import SearchBar from '../../components/SearchBar'
import dishes from '../../data/mockDishes'
import Tabs from '../../components/Tabs'
import Summary from '../../components/Summary'


import './index.css'
import Filter from '../../components/Filters'
const MenuPage = () => {

  // Track selected category like MAIN COURSE, STARTER, etc.
const [selectedCategory, setSelectedCategory] = useState("MAIN COURSE")
// Track selected category like MAIN COURSE, STARTER, etc.
const [searchTerm, setSearchTerm] = useState("")
const [vegOnly, setVegOnly] = useState(false)
const [nonVegOnly, setNonVegOnly] = useState(false)
const [selectedDishes, setSelectedDishes] = useState([])


// Remove dish from summary list
const handleRemoveDish = (dish) => {
  setSelectedDishes(selectedDishes.filter((d) => d.id !== dish.id));
};





  return (
    <div className='menu-container'>
      {/* searchbar */}
        <SearchBar searchTerm={searchTerm} setSearchTerm={setSearchTerm}/>

        {/* Tab */}
        <Tabs
          selectedCategory={selectedCategory}
        setSelectedCategory={setSelectedCategory}
        selectedDishes = {selectedDishes}
        
        
        />

        {/* Filter */}
        <Filter
         vegOnly={vegOnly}
         setVegOnly={setVegOnly}
         nonVegOnly={nonVegOnly}
         setNonVegOnly={setNonVegOnly}


        
        
        />
        {/* DishList */}
        <DishList dishes={dishes}
        
        selectedCategory = {selectedCategory}
        searchTerm = {searchTerm}
        vegOnly = {vegOnly}
        nonVegOnly = {nonVegOnly}
        selectedDishes ={selectedDishes}
         setSelectedDishes={setSelectedDishes}
        
        
        
        
        /> 
        
          {/* summary */}
          <Summary selectedDishes={selectedDishes} onRemove={handleRemoveDish}/>
        
       
    </div>
  )
}

export default MenuPage
