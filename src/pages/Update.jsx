import React, { useState, useEffect } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import axios from 'axios'

const Update = () => {
  const navigate = useNavigate()
  const { id } = useParams()

  const [recipe, setRecipe] = useState({
    nom: '',
    pays: '',
    image: '',
    description: '',
    ingredients: '',
    etapes: ''
  })

  useEffect(() => {
    axios.get(`http://localhost:3000/recettes/${id}`)
      .then((res) => {
        const data = res.data
        setRecipe({
          nom: data.nom || '',
          pays: data.pays || '',
          image: data.image || '',
          description: data.description || '',
          ingredients: Array.isArray(data.ingredients) ? data.ingredients.join('\n') : data.ingredients || '',
          etapes: Array.isArray(data.etapes) ? data.etapes.join('\n') : data.etapes || ''
        })
      })
      .catch((err) => console.error(err))
  }, [id])

  const handleChange = (e) => {
    const { name, value } = e.target
    setRecipe((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const payload = {
      ...recipe,
      ingredients: recipe.ingredients.split('\n'),
      etapes: recipe.etapes.split('\n')
    }
    axios.put(`http://localhost:3000/recettes/${id}`, payload)
      .then(() => navigate('/admin'))
      .catch((error) => console.error(error))
  }

  return (
    <div className="contact-form">
      <h2>Modifier la recette</h2>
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

export default Update
