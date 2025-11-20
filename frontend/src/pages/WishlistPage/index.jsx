// frontend/src/pages/WishlistPage.js

import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { ProductCard } from '../../components';
import {useProductStore} from '../../store';
import { Link } from 'react-router';

export const WishlistPage = () => {
    const wishlistIds = useProductStore(state => state.wishlistIds);
    const fetchWishlist = useProductStore(state => state.fetchWishlist);
    useEffect(()=>{
        fetchWishlist();
    },[])
    const [wishlistProducts, setWishlistProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const isAuthenticated = !!localStorage.getItem('userToken');

    const fetchDetailedWishlist = async () => {
        if (!isAuthenticated) return;
        setLoading(true);

        try {
            const { data } = await axios.get('http://localhost:5000/api/users/wishlist', {
                headers: { Authorization: localStorage.getItem('userToken') }
            });
            setWishlistProducts(data);
        } catch (error) {
            console.error('Failed to load wishlist details:', error);
            setWishlistProducts([]);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchDetailedWishlist();
    }, [wishlistIds, isAuthenticated]);

    if (!isAuthenticated) {
        return (
            <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4 sm:px-6 lg:px-8">
                <div className="max-w-md w-full space-y-8 text-center">
                    <h2 className="mt-6 text-3xl font-extrabold text-gray-900">
                        Login to view your Wishlist
                    </h2>
                    <p className="mt-2 text-sm text-gray-600">
                        Please login to view your wishlist. 
                    </p>
                    <div className="mt-6">
                       <Link 
                            to="/login" 
                            className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
                        >
                            Login (TestUser)
                        </Link>
                    </div>
                </div>
            </div>
        );
    }

    if (loading) {
        return (
            <div className="min-h-screen bg-gray-50 flex items-center justify-center">
                <div className="flex flex-col items-center">
                     <svg className="animate-spin h-12 w-12 text-indigo-600" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 2.129 5.824 5 6.29v-4.01z"></path>
                    </svg>
                    <p className="mt-4 text-gray-600">Loading your wishlist...</p>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-7xl mx-auto">
                <div className="text-center mb-10">
                    <h1 className="text-3xl font-extrabold text-gray-900 sm:text-4xl">
                        Your Wishlist
                    </h1>
                    <p className="mt-3 text-md text-gray-600">
                        Below are the items you have saved for later
                    </p>
                </div>
                

                { wishlistProducts?.length === 0 ? (
                    <div className="flex flex-col items-center justify-center py-12">
                        <svg className="h-24 w-24 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 13V19M5 13V19M12 4v4m0 4h.01M12 8H5.01M12 8H19" />
                        </svg>
                        <p className="mt-2 text-lg font-medium text-gray-900">Your wishlist is empty</p>
                        <p className="mt-1 text-gray-500">When you find something you love add it to your wishlist!</p>
                         <Link
                            to="/"
                            className="mt-6 inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
                        >
                            Browse Products
                        </Link>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                        {wishlistProducts.map((product) => (
                            <ProductCard key={product._id} product={product} />
                        ))}
                    </div>
                )} 
            </div>
        </div>
    );
};