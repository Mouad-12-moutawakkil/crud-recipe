import React from 'react'
import { Link } from 'react-router-dom'
import { useNavigate } from 'react-router-dom'

const Card = ({ recette }) => {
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
        <button className="recipe-button" onClick={() => navigate(`/detail/${recette.id}`, { state: { recette } })}>
          Voir la recette
        </button>
    </div>
  )
}

export default Card
