import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'

const Create = () => {
  const navigate = useNavigate()

  const [recipe, setRecipe] = useState({
    nom: '',
    pays: '',
    image: '',
    description: '',
    ingredients: '',
    etapes: ''
  })

  const handleChange = (e) => {
    const { name, value } = e.target
    setRecipe((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    axios.post('http://localhost:3000/recettes', recipe)
    .then(() => navigate('/admin'))
    .catch(error => console.error(error));
  }

  return (
    <div className="contact-form">
      <h2>Ajouter une recette</h2>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Nom</label>
          <input
            type="text"
            name="nom"
            value={recipe.nom}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label>Pays / Catégorie</label>
          <input
            type="text"
            name="pays"
            value={recipe.pays}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label>Image (URL)</label>
          <input
            type="text"
            name="image"
            value={recipe.image}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label>Description</label>
          <textarea
            name="description"
            value={recipe.description}
            onChange={handleChange}
            rows={3}
          />
        </div>

        <div className="form-group">
          <label>Ingrédients (un par ligne)</label>
          <textarea
            name="ingredients"
            value={recipe.ingredients}
            onChange={handleChange}
            rows={5}
          />
        </div>

        <div className="form-group">
          <label>Étapes (un par ligne)</label>
          <textarea
            name="etapes"
            value={recipe.etapes}
            onChange={handleChange}
            rows={5}
          />
        </div>

        <button type="submit">Enregistrer</button>
      </form>
    </div>
  )
}

export default Create
