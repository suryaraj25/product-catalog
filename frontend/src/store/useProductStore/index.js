
import { create } from 'zustand';
import axios from 'axios';

const getAuthToken = () => localStorage.getItem('userToken');
const isAuthenticated = !!getAuthToken(); 

const axiosInstance = axios.create({
    baseURL: 'http://localhost:5000/',
});

export const useProductStore = create((set, get) => ({
    products: [],
    loading: false,
    error: null,
    totalPages: 1,
    noResultsMessage: '',
    filters: {
        keyword: '', category: '', brand: '', priceRange: '', rating: 0, pageNumber: 1,
    },

    wishlistIds: [], 

    isAuthenticated: !!getAuthToken(),

   
    loginUser: async (email, password) => {
        try {
           
            const { data } = await axiosInstance.post('/api/users/login', { email, password }); 
            
            localStorage.setItem('userToken', data.token);
            set({ isAuthenticated: true });
            
            window.location.href = '/'; 
            
        } catch (error) {
            console.error('Login failed:', error.response?.data?.message || 'Network Error');
            throw new Error(error.response?.data?.message || 'Login failed. Check server status.');
        }
    },

    registerUser: async (username, email, password) => {
        try {
          
            const { data } = await axiosInstance.post('/api/users/register', { username, email, password });
            
            localStorage.setItem('userToken', data.token);
            set({ isAuthenticated: true });
            window.location.href = '/'; 
            
        } catch (error) {
            console.error('Registration failed:', error.response?.data?.message || 'Network Error');
            throw new Error(error.response?.data?.message || 'Registration failed. Check server status.');
        }
    },
    
    logoutUser: () => {
        localStorage.removeItem('userToken');
        set({ isAuthenticated: false, wishlistIds: [] }); // Clear state
        window.location.href = '/'; 
    },
    
   setFilter: (key, value) => {
        const isFilterChange = key !== 'pageNumber';
        set(state => ({ 
            filters: { ...state.filters, [key]: value, pageNumber: isFilterChange ? 1 : value, } 
        }));
    },

    fetchProducts: async () => {
        const { filters } = get();
        set({ loading: true, error: null, noResultsMessage: '' });

        const searchParams = new URLSearchParams();
        Object.entries(filters).forEach(([key, value]) => {
            if (value || (value === 0 && key === 'rating')) searchParams.append(key, value);
        });
        
        try {
            const { data } = await axiosInstance.get(`/api/products?${searchParams.toString()}`);
            
            if (data.message === "No results found.") {
                 set({ products: [], noResultsMessage: data.message, totalPages: 0 });
            } else {
                 set({ products: data.products, totalPages: data.pages, noResultsMessage: '' });
            }
        } catch (error) {
            set({ error: error.message, products: [], totalPages: 1, noResultsMessage: 'Failed to connect to API.' });
        } finally {
            set({ loading: false });
        }
    },
    
    fetchWishlist: async () => {
        if (!getAuthToken()) return;
        try {
            const { data } = await axiosInstance.get('/api/users/wishlist', {
                headers: { Authorization: getAuthToken() }
            });
            set({ wishlistIds: data.map(item => item._id) }); 
        } catch (error) {
            console.error("Failed to load initial wishlist", error);
            set({ wishlistIds: [] });
        }
    },

    toggleWishlist: async (productId) => {
        if (!getAuthToken()) return alert('Please log in to manage your wishlist.');
        
        const isWishlisted = get().wishlistIds.includes(productId);
        const method = isWishlisted ? 'delete' : 'post';
        const endpoint = `/api/users/wishlist/${productId}`;

        try {
            await axiosInstance({
                method: method,
                url: endpoint,
                headers: { Authorization: getAuthToken() }
            });

            set(state => ({
                wishlistIds: isWishlisted 
                    ? state.wishlistIds.filter(id => id !== productId) 
                    : [...state.wishlistIds, productId]
            }));

        } catch (error) {
            console.error(`Failed to update wishlist`, error);
            alert('Could not update wishlist. Server error.');
        }
    }
}));

