import { Route, Routes } from 'react-router';

import HomePage from '../pages/discovery/HomePage.jsx';
import AboutPage from '../pages/about/AboutPage.jsx';
import ContactPage from '../pages/contact/ContactPage.jsx';
import PrivacyPage from '../pages/privacy/PrivacyPage.jsx';
import LoginPage from '../pages/auth/LoginPage.jsx';
import SignupPage from '../pages/auth/SignupPage.jsx';
import RecipesPage from '../pages/recipes/RecipesPage.jsx';
import RecipeDetailPage from '../pages/recipes/RecipeDetailPage.jsx';
import CategoriesPage from '../pages/categories/CategoriesPage.jsx';
import SearchPage from '../pages/search/SearchPage.jsx';
import FavoritesPage from '../pages/favorites/FavoritesPage.jsx';
import ProfilePage from '../pages/profile/ProfilePage.jsx';
import AdminPage from '../pages/admin/AdminPage.jsx';
import NotFoundPage from '../pages/error/NotFoundPage.jsx';

export default function AppRouter() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/about" element={<AboutPage />} />
      <Route path="/contact" element={<ContactPage />} />
      <Route path="/privacy" element={<PrivacyPage />} />
      <Route path="/signup" element={<SignupPage />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/recipes" element={<RecipesPage />} />
      <Route path="/recipes/:recipeId" element={<RecipeDetailPage />} />
      <Route path="/search" element={<SearchPage />} />
      <Route path="/categories" element={<CategoriesPage />} />
      <Route path="/favorites" element={<FavoritesPage />} />
      <Route path="/profile" element={<ProfilePage />} />
      <Route path="/admin" element={<AdminPage />} />
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}