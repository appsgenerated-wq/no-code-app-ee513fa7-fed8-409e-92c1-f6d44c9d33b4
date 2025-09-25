import React, { useEffect, useState, useCallback } from 'react';
import { ClockIcon, UserIcon, PlusIcon, TrashIcon, PencilIcon, XMarkIcon } from '@heroicons/react/24/outline';

const DashboardPage = ({ user, onLogout, manifest }) => {
  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [newRecipe, setNewRecipe] = useState({ title: '', description: '', ingredients: '', instructions: '', prepTime: 30, cookTime: 30 });
  const [imageFile, setImageFile] = useState(null);
  
  const loadRecipes = useCallback(async () => {
    setLoading(true);
    try {
      const response = await manifest.from('recipes').find({
        include: ['author'],
        filter: { status: 'published' },
        sort: { createdAt: 'desc' }
      });
      setRecipes(response.data);
    } catch (error) {
      console.error('Failed to load recipes:', error);
    } finally {
      setLoading(false);
    }
  }, [manifest]);

  useEffect(() => {
    loadRecipes();
  }, [loadRecipes]);

  const handleCreateRecipe = async (e) => {
    e.preventDefault();
    try {
      let imageUrl = null;
      if (imageFile) {
        const uploadResponse = await manifest.upload(imageFile);
        imageUrl = uploadResponse.url;
      }
      
      await manifest.from('recipes').create({ ...newRecipe, image: imageUrl });
      
      setNewRecipe({ title: '', description: '', ingredients: '', instructions: '', prepTime: 30, cookTime: 30 });
      setImageFile(null);
      setShowCreateForm(false);
      loadRecipes(); // Refresh the list
    } catch (error) {
      console.error('Failed to create recipe:', error);
      alert('Could not create recipe. Please check your input.');
    }
  };

  const handleDeleteRecipe = async (recipeId) => {
    if (window.confirm('Are you sure you want to delete this recipe?')) {
        try {
            await manifest.from('recipes').delete(recipeId);
            loadRecipes();
        } catch (error) {
            console.error('Failed to delete recipe:', error);
            alert('You do not have permission to delete this recipe.');
        }
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-2">
              <h1 className="text-xl font-bold text-gray-900">FoodieFinds Dashboard</h1>
            </div>
            <div className="flex items-center space-x-4">
              <span className="text-sm font-medium text-gray-600">Welcome, {user.name}!</span>
              <a href="/admin" target="_blank" rel="noopener noreferrer" className="text-sm font-medium text-gray-600 hover:text-blue-600 transition-colors">Admin</a>
              <button onClick={onLogout} className="bg-red-600 hover:bg-red-700 text-white font-medium py-2 px-4 rounded-lg text-sm transition-colors shadow-sm">
                Logout
              </button>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-3xl font-bold text-gray-900">Latest Recipes</h2>
          <button onClick={() => setShowCreateForm(true)} className="inline-flex items-center bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-lg shadow-sm">
            <PlusIcon className="h-5 w-5 mr-2" />
            New Recipe
          </button>
        </div>

        {showCreateForm && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-lg shadow-xl p-8 w-full max-w-2xl max-h-full overflow-y-auto relative">
                <button onClick={() => setShowCreateForm(false)} className="absolute top-4 right-4 text-gray-400 hover:text-gray-600">
                    <XMarkIcon className="h-6 w-6" />
                </button>
              <h3 className="text-2xl font-semibold mb-6">Create a New Recipe</h3>
              <form onSubmit={handleCreateRecipe} className="space-y-4">
                <input type="text" placeholder="Recipe Title" value={newRecipe.title} onChange={(e) => setNewRecipe({ ...newRecipe, title: e.target.value })} className="w-full p-2 border rounded-md shadow-sm" required />
                <textarea placeholder="Description" value={newRecipe.description} onChange={(e) => setNewRecipe({ ...newRecipe, description: e.target.value })} className="w-full p-2 border rounded-md shadow-sm h-24" required />
                <textarea placeholder="Ingredients (one per line)" value={newRecipe.ingredients} onChange={(e) => setNewRecipe({ ...newRecipe, ingredients: e.target.value })} className="w-full p-2 border rounded-md shadow-sm h-32" required />
                <textarea placeholder="Instructions" value={newRecipe.instructions} onChange={(e) => setNewRecipe({ ...newRecipe, instructions: e.target.value })} className="w-full p-2 border rounded-md shadow-sm h-40" required />
                <div className="grid grid-cols-2 gap-4">
                    <input type="number" placeholder="Prep Time (mins)" value={newRecipe.prepTime} onChange={(e) => setNewRecipe({ ...newRecipe, prepTime: parseInt(e.target.value) })} className="w-full p-2 border rounded-md shadow-sm" required />
                    <input type="number" placeholder="Cook Time (mins)" value={newRecipe.cookTime} onChange={(e) => setNewRecipe({ ...newRecipe, cookTime: parseInt(e.target.value) })} className="w-full p-2 border rounded-md shadow-sm" required />
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Recipe Image</label>
                    <input type="file" onChange={(e) => setImageFile(e.target.files[0])} className="w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100" />
                </div>
                <button type="submit" className="bg-blue-600 text-white px-6 py-2 rounded-lg font-semibold shadow-sm hover:bg-blue-700">Create Recipe</button>
              </form>
            </div>
          </div>
        )}

        {loading ? (
          <p className="text-gray-500">Loading recipes...</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {recipes.map(recipe => (
              <div key={recipe.id} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300 flex flex-col">
                <img src={recipe.image?.card?.url || 'https://placehold.co/400x300'} alt={recipe.title} className="w-full h-48 object-cover" />
                <div className="p-6 flex flex-col flex-grow">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{recipe.title}</h3>
                  <p className="text-gray-600 text-sm mb-4 flex-grow">{recipe.description.substring(0, 100)}...</p>
                  <div className="flex items-center text-sm text-gray-500 space-x-4 mb-4">
                      <span className="flex items-center"><ClockIcon className="h-4 w-4 mr-1"/> {recipe.prepTime + recipe.cookTime} min</span>
                      <span className="flex items-center"><UserIcon className="h-4 w-4 mr-1"/> {recipe.author?.name || 'Unknown'}</span>
                  </div>
                  {user.id === recipe.author?.id && (
                    <div className="border-t pt-4 mt-auto flex justify-end space-x-2">
                        <button onClick={() => alert('Edit feature coming soon!')} className="p-2 text-gray-500 hover:text-blue-600"><PencilIcon className="h-5 w-5" /></button>
                        <button onClick={() => handleDeleteRecipe(recipe.id)} className="p-2 text-gray-500 hover:text-red-600"><TrashIcon className="h-5 w-5" /></button>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}

      </main>
    </div>
  );
};

export default DashboardPage;
