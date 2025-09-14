import  { useEffect } from "react"
import './index.css'


const CATEGORIES = ["STARTER", "MAIN COURSE", "DESSERT", "SIDES"]

 function Tabs({ selectedCategory, setSelectedCategory }) {

      
   
        useEffect(() => {
    if (!selectedCategory) {
      setSelectedCategory(CATEGORIES[0])
    }
  }, [selectedCategory, setSelectedCategory])



  return (
    <div className='tabs-conatiner'>
        {CATEGORIES.map((cate) => (
        <button
          key={cate}
          className={`tab-button ${selectedCategory === cate ? "active" : ""}`}
          onClick={() => setSelectedCategory(cate)}
        >
          {cate}
        </button>
      ))}
    </div>
  );
}
    
export default Tabs