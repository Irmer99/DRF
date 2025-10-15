
import { useEffect, useState } from 'react'
import './App.css'
import { getProducts } from './services/api'

function App() {
  const [load, setLoad] = useState(true)
  const [items, setItems] = useState([])
  const [err, setErr] = useState(false)

  useEffect(() => {

      fetchProducts()
  }, [])
  // our fetch function

  const fetchProducts = async() => {
    try {
      setLoad(true)
      const response = await getProducts()
      console.log("res", response.data)
      setItems(response.data)
      setLoad(false)
      
    } catch (error) {
      setErr(true)
      console.log(error)      
    }
  }
  // mapping out our item list
  // if item is available list it in stock else unavailable

  return (
    <>
    <h1>Product List</h1>
    
      <div>
        {load ? ( <p>Loading ...</p> ) : 
        ( <div className='card-container'>
          {
          items.map((item, i) => (
          <div key={i} className='card'>
            <h3>{item.name}</h3>
            {item.description}
            <p>{item.price}</p>
            <p className= {item.available ? "true" : "false"}>{item.available ? "In stock" : "Out of Stock"}</p>
          </div>) 
          
          )}
        </div> ) }

          {err && ( <p>Failed to fetch Products</p> )}
      </div>
    </>
  )
}

export default App
