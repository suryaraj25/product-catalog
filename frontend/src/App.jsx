
import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router';
import {LoginPage, ProductListingPage, RegisterPage, WishlistPage} from './pages';
import { useProductStore } from './store';
import { Header } from './components/Header';

const App = () => {
    const isAuthenticated  = useProductStore(s => s.isAuthenticated);
    return (
        <Router>
            <Header/>
            <main className="">
                <Routes>
                    <Route path="/" element={isAuthenticated ? <ProductListingPage /> : <Navigate to={"/login"}/>} exact />
                    <Route path="/wishlist" element={isAuthenticated ? <WishlistPage /> : <Navigate to={"/login"}/>} />
                    <Route path="/login" element={!isAuthenticated ? <LoginPage /> : <Navigate to={"/"}/>} />       {/* <-- NEW */}
                    <Route path="/register" element={!isAuthenticated ?<RegisterPage />: <Navigate to={"/"}/>} />
                </Routes>
            </main>
        </Router>
    );
};

export default App;