import { useEffect , useState } from 'react'
import Card from '../Components/Card'
import axios from 'axios'

const Recette = () => {
  const [recettes, setRecettes] = useState([]);
  useEffect(() => {
    axios.get('http://localhost:3000/recettes')
    .then(response => setRecettes(response.data))
    .catch(error => console.error(error));
  }, []);
  
   return (
    <div className="container">

      <h1 className="title">
        Liste des recettes
      </h1>

      <div className="recipe-list">
        {recettes.map((d, i) => (
          <Card
            key={i}
            recette={d}
            index={d.id}
          />
        ))}
      </div>

    </div>
  )
}

export default Recette
