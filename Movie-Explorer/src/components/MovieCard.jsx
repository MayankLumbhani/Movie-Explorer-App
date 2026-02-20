import React from 'react';
import { Link } from 'react-router-dom';
import { useFavorites } from '../context/FavoritesContext';

const MovieCard = ({ movie, isFavoritePage = false }) => {
    const { isFavorite, addFavorite, removeFavorite } = useFavorites();

    // Strict field extraction based on exact API structure
    const id = movie?.id;
    const title = movie?.primaryTitle || movie?.originalTitle || "No Title";
    const year = movie?.startYear || "N/A";
    const type = movie?.type || "N/A";
    const poster = movie?.primaryImage?.url || "https://via.placeholder.com/300x450?text=No+Poster";

    const favoriteStatus = isFavorite(id);

    const toggleFavorite = (e) => {
        e.preventDefault();
        e.stopPropagation();
        if (favoriteStatus) {
            removeFavorite(id);
        } else {
            addFavorite(id);
        }
    };

    const handleRemove = (e) => {
        e.preventDefault();
        e.stopPropagation();
        removeFavorite(id);
    };

    return (
        <div className="movie-card">
            <div className="movie-poster">
                <img
                    src={poster}
                    alt={title}
                    onError={(e) => {
                        e.target.src = 'https://via.placeholder.com/300x450?text=No+Poster';
                    }}
                />
            </div>
            <div className="movie-info">
                <div>
                    <h3>{title}</h3>
                    <p className="movie-year">{year} • {type}</p>
                </div>
                <div className="card-actions">
                    <Link to={`/movie/${id}`} className="view-details-btn">Details</Link>
                    {isFavoritePage ? (
                        <button onClick={handleRemove} className="remove-btn" title="Remove from Favorites">
                            Remove
                        </button>
                    ) : (
                        <button
                            onClick={toggleFavorite}
                            className={`favorite-icon-btn ${favoriteStatus ? 'active' : ''}`}
                            title={favoriteStatus ? 'Remove from Favorites' : 'Add to Favorites'}
                        >
                            {favoriteStatus ? '❤️' : '🤍'}
                        </button>
                    )}
                </div>
            </div>
        </div>
    );
};

export default MovieCard;
