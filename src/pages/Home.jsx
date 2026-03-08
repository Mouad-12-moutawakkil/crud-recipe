import React from 'react'
import { useNavigate } from 'react-router-dom'

const Home = () => {
  const navigate = useNavigate()
  return (
    <div className='home'>
     <h1>Welcome To Hesoyam Food's !</h1>
      <h3>Discover delicious recipes and cooking tips Worlwide !</h3>
      <button onClick={() => navigate('/recette')}>Explorer Les Recettes !</button>
    </div>
  )
}

export default Home
