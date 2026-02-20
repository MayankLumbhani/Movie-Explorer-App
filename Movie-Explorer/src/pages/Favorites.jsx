import React, { useState, useEffect } from 'react';
import { useFavorites } from '../context/FavoritesContext';
import MovieCard from '../components/MovieCard';
import Loader from '../components/Loader';

const Favorites = () => {
    const { favorites } = useFavorites();
    const [favoriteMovies, setFavoriteMovies] = useState([]);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        const fetchFavoriteMovies = async () => {
            if (favorites.length === 0) {
                setFavoriteMovies([]);
                return;
            }

            setLoading(true);
            try {
                const moviePromises = favorites.map(id =>
                    fetch(`https://api.imdbapi.dev/titles/${id}`).then(res => {
                        if (!res.ok) return null;
                        return res.json();
                    })
                );
                const results = await Promise.all(moviePromises);
                setFavoriteMovies(results.filter(movie => movie !== null));
            } catch (err) {
                console.error('Error fetching favorites:', err);
            } finally {
                setLoading(false);
            }
        };

        fetchFavoriteMovies();
    }, [favorites]);

    if (loading && favoriteMovies.length === 0) return <Loader />;

    return (
        <div className="page favorites-page">
            <div style={{ padding: '20px' }}>
                <h1>My Favorites</h1>

                {favorites.length === 0 ? (
                    <div className="empty-message">
                        <p>No favorite movies added yet.</p>
                    </div>
                ) : (
                    <div className="movies-grid">
                        {favoriteMovies.map(movie => (
                            <MovieCard key={movie.id} movie={movie} isFavoritePage={true} />
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default Favorites;
