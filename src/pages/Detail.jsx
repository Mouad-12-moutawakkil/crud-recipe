import React from 'react'
import { useLocation , useNavigate } from 'react-router-dom'

const Detail = () => {
  const recette = useLocation().state.recette;
  const navigate = useNavigate();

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
        <button className="back" onClick={() => navigate('/recette')}>
          Retour
        </button>
    </div>
  )
}

export default Detail
