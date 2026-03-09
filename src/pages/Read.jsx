import { useLocation , useNavigate } from 'react-router-dom';

const Read = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const recette = location.state.recette;

  return (
    <div className="recipe-card">
      <img
        src={recette.image}
        alt={recette.nom}
        className="recipe-image"
      />

      <h2 className="recipe-title">{recette.nom}</h2>

      <p className="recipe-country">{recette.pays}</p>

      <p className="recipe-description">{recette.description}</p>
      <ul className="recipe-ingredients">
        {recette.ingredients.map((ingredient, index) => (
            <li key={index}>{ingredient}</li>
        ))}
      </ul>
        <button className="back" onClick={() => navigate('/admin')}>
          Retour
        </button>
    </div>
  )
}

export default Read
