import { createContext, useState } from 'react';
import { useNavigate } from 'react-router-dom';

export const GlobalContext = createContext(null);

export default function GlobalState({ children }) {
  const [searchParam, setSearchParam] = useState('');
  const [recipeList, setRecipeList] = useState([]);
  const [recipeDetailsData, setRecipeDetailsData] = useState(null);
  const [favoritesList, setFavoritesList] = useState([]);
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  async function handleSubmit(event) {
    event.preventDefault();
    try {
      const response = await fetch(`https://forkify-api.herokuapp.com/api/v2/recipes?search=${searchParam}`);
      const data = await response.json();

      console.log(data?.data?.recipes);
      console.log(searchParam);

      if (data?.data?.recipes) {
        setLoading(false);
        setRecipeList(data?.data?.recipes);
        setSearchParam('');
        navigate('/');
      }
    } catch (error) {
      console.log(error);
      setLoading(false);
      setSearchParam('');
    }
  }

  function handleAddToFavorite(currentItem) {
    let copyFavoritesList = [...favoritesList];
    let index = copyFavoritesList.findIndex(item => item.id === currentItem.id);

    if (index === -1) {
      copyFavoritesList.push(currentItem);
    } else {
      copyFavoritesList.splice(index);
    }
    
    setFavoritesList(copyFavoritesList);
  }

  return (
    <GlobalContext.Provider
      value={{
        searchParam,
        loading,
        recipeList,
        setSearchParam,
        handleSubmit,
        recipeDetailsData,
        setRecipeDetailsData,
        handleAddToFavorite,
        favoritesList
      }}
    >
      {children}
    </GlobalContext.Provider>
  );
}