import { Route, Routes } from 'react-router';

import HomePage from '../pages/discovery/HomePage.jsx';
import LoginPage from '../pages/auth/LoginPage.jsx';
import SignupPage from '../pages/auth/SignupPage.jsx';
import RecipesPage from '../pages/recipes/RecipesPage.jsx';
import RecipeDetailPage from '../pages/recipes/RecipeDetailPage.jsx';
import CookingPage from '../pages/cooking/CookingPage.jsx';
import CategoriesPage from '../pages/categories/CategoriesPage.jsx';
import SearchPage from '../pages/search/SearchPage.jsx';
import FavoritesPage from '../pages/favorites/FavoritesPage.jsx';
import ProfilePage from '../pages/profile/ProfilePage.jsx';
import AdminPage from '../pages/admin/AdminPage.jsx';
import NotFoundPage from '../pages/error/NotFoundPage.jsx';
import ForbiddenPage from '../pages/error/ForbiddenPage.jsx';
import ServerErrorPage from '../pages/error/ServerErrorPage.jsx';

export default function AppRouter() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/signup" element={<SignupPage />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/recipes" element={<RecipesPage />} />
      <Route path="/recipes/:recipeId" element={<RecipeDetailPage />} />
      <Route path="/cooking" element={<CookingPage />} />
      <Route path="/search" element={<SearchPage />} />
      <Route path="/categories" element={<CategoriesPage />} />
      <Route path="/favorites" element={<FavoritesPage />} />
      <Route path="/profile" element={<ProfilePage />} />
      <Route path="/admin" element={<AdminPage />} />
      <Route path="/403" element={<ForbiddenPage />} />
      <Route path="/500" element={<ServerErrorPage />} />
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}