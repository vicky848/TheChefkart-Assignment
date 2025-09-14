import './index.css'

 function SearchBar({ searchTerm, setSearchTerm }) {
  return (
    <div className='search-container'>
        <input
        className='search'
        type='text'
        placeholder=' Search dish for your party...'

        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        
        />
      
    </div>
  )
}
export default SearchBar