const movieForm = document.querySelector('#add-movie-form');
const titleInput = document.querySelector('#movie-title');
const genreInput = document.querySelector('#movie-genre');
const ratingInput = document.querySelector('#movie-rating');
const moviesContainer = document.querySelector('#movies-container');
const moviesCountEl = document.querySelector('#movies-count');
const emptyMessage = document.querySelector('#empty-message');

const searchInput = document.querySelector('#search-input');
const genreFilter = document.querySelector('#genre-filter');
const sortSelect = document.querySelector('#sort-select');



let movies = [
    { id: 1, title: 'Інтерстеллар', genre: 'Фантастика', rating: 9, watched: false },
    { id: 2, title: 'Початок', genre: 'Фантастика', rating: 10, watched: true },
    { id: 3, title: 'Джентльмени', genre: 'Комедія', rating: 8, watched: false }
];


function updateInterfaceStatus(visibleCount) {
    moviesCountEl.textContent = movies.length; 
    
    if (visibleCount === 0) {
        emptyMessage.classList.remove('hidden');
    } else {
        emptyMessage.classList.add('hidden');
    }
}



function updateGenreFilterOptions() {
    const genres = ['all', ...new Set(movies.map(m => m.genre.trim()))];
    const currentSelection = genreFilter.value;
    
    genreFilter.innerHTML = '';
    genres.forEach(genre => {
        const option = document.createElement('option');
        option.value = genre;
        option.textContent = genre === 'all' ? 'Усі жанри' : genre;
        genreFilter.appendChild(option);
    });
    
    if (genres.includes(currentSelection)) {
        genreFilter.value = currentSelection;
    }
}



function renderMovies() {
    moviesContainer.innerHTML = '';

    const searchText = searchInput.value.toLowerCase().trim();
    const selectedGenre = genreFilter.value;
    const sortValue = sortSelect.value;

    let filteredMovies = movies.filter(movie => {
        const matchesSearch = movie.title.toLowerCase().includes(searchText);
        const matchesGenre = selectedGenre === 'all' || movie.genre === selectedGenre;
        return matchesSearch && matchesGenre;
    });

    if (sortValue === 'title-asc') {
        filteredMovies.sort((a, b) => a.title.localeCompare(b.title));
    } else if (sortValue === 'rating-desc') {
        filteredMovies.sort((a, b) => b.rating - a.rating);
    }

    filteredMovies.forEach(movie => {
        const card = document.createElement('div');
        card.classList.add('movie-card');
        
        if (movie.watched) {
            card.classList.add('watched');
        }

        card.innerHTML = `
            <div>
                <h3>${movie.title}</h3>
                <div class="movie-meta">Жанр: ${movie.genre} | ⭐ ${movie.rating}/10</div>
            </div>
            <div class="card-actions">
                <button class="btn-watch">${movie.watched ? 'Невідвідано' : 'Переглянуто'}</button>
                <button class="btn-delete">Видалити</button>
            </div>
        `;

        const watchBtn = card.querySelector('.btn-watch');
        watchBtn.addEventListener('click', () => toggleWatched(movie.id));

        const deleteBtn = card.querySelector('.btn-delete');
        deleteBtn.addEventListener('click', () => deleteMovie(movie.id));

        moviesContainer.appendChild(card);
    });

    updateInterfaceStatus(filteredMovies.length);
}



function addMovie() {
    const title = titleInput.value.trim();
    const genre = genreInput.value.trim();
    const rating = parseInt(ratingInput.value);

    if (!title || !genre || isNaN(rating)) return;

    const newMovie = {
        id: Date.now(), 
        title: title,
        genre: genre,
        rating: rating,
        watched: false
    };

    movies.push(newMovie);
    
    movieForm.reset();
    
    updateGenreFilterOptions();
    renderMovies();
}

function deleteMovie(id) {
    movies = movies.filter(movie => movie.id !== id);
    updateGenreFilterOptions();
    renderMovies();
}

function toggleWatched(id) {
    movies = movies.map(movie => {
        if (movie.id === id) {
            return { ...movie, watched: !movie.watched };
        }
        return movie;
    });
    renderMovies();
}

movieForm.addEventListener('submit', addMovie);

searchInput.addEventListener('input', renderMovies);
genreFilter.addEventListener('change', renderMovies);
sortSelect.addEventListener('change', renderMovies);

document.addEventListener('DOMContentLoaded', () => {
    updateGenreFilterOptions();
    renderMovies();
});