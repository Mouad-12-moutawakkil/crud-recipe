import { useEffect, useState } from 'react'
import axios from 'axios'
import { Link , useNavigate } from 'react-router-dom'

const Admin = () => {
  const [recettes, setRecettes] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    axios.get('http://localhost:3000/recettes')
      .then(response => setRecettes(response.data))
      .catch(error => console.error(error))
  }, [])

  return (
    <div className="admin-page">
      <h1 className="admin-title">Admin</h1>

      <div className="table-container">
        <div className="admin-actions">
            <Link to="/create">Ajouter une recette</Link>
        </div>
        <table className="admin-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Nom</th>
              <th>Pays</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {recettes.map((recette) => (
              <tr key={recette.id}>
                <td>{recette.id}</td>
                <td>{recette.nom}</td>
                <td>{recette.pays}</td>
                <td className="action-buttons">
                  <button className="btn view-btn" onClick={() => navigate(`/read/${recette.id}`)}>Voir</button>
                  <button className="btn edit-btn" onClick={() => navigate(`/update/${recette.id}`)}>Modifier</button>
                  <button className="btn delete-btn" >Supprimer</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default Admin