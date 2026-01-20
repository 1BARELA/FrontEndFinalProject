
document.addEventListener('DOMContentLoaded', () => {
    fetchMovies();
});

let all_movies = [];
let trending_movies = [];


const burgerMenu = document.getElementById('burgerMenu');
const mobileLinks = document.querySelectorAll('.mobile-link');

burgerMenu.addEventListener('click', () => {
    burgerMenu.classList.toggle('active');
    mobileMenu.classList.toggle('active');
});


// roca burger menius gavxsnidi da resize gavuketebdi pages desktop zomaze burger menu ar ixureboda da ibageboda
window.addEventListener('resize', () => {
    if (window.innerWidth >= 420) {
        burgerMenu.classList.remove('active');
        mobileMenu.classList.remove('active');
    }
});

// mobiluris menius daxurva yovel dawkapebaze
mobileLinks.forEach(link => {
    link.addEventListener('click', () => {
        burgerMenu.classList.remove('active');
    });
});


const header = document.getElementById('header');
window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 1) {
        header.classList.add('fixed');
    } else {
        header.classList.remove('fixed');
    }
});


async function fetchMovies() {
    try {
        
        const popularResponse = await fetch(
            `https://api.themoviedb.org/3/movie/popular?api_key=8f9097c8ab1b1b47cfbd453663afa94c&language=en-US&page=1`
        );
        
        if (!popularResponse.ok) {
            throw new Error('Failed to fetch popular movies');
        }
        
        const popularData = await popularResponse.json();
        
        
        const trendingResponse = await fetch(
            `https://api.themoviedb.org/3/trending/movie/week?api_key=8f9097c8ab1b1b47cfbd453663afa94c`
        );
        
        if (!trendingResponse.ok) {
            throw new Error('Failed to fetch trending movies');
        }
        
        const trendingData = await trendingResponse.json();


        all_movies = popularData.results.map(movie => ({
            id: movie.id,
            title: movie.title,
            poster: movie.poster_path 
                ? `https://image.tmdb.org/t/p/w500${movie.poster_path}` 
                : 'No_Image_Available.png',
            rating: movie.vote_average.toFixed(1),
            year: movie.release_date ? new Date(movie.release_date).getFullYear() : 'N/A',
            genre: getGenreName(movie.genre_ids[0])
        }));


        trending_movies = trendingData.results.slice(0, 3).map(movie => ({
            id: movie.id,
            title: movie.title,
            poster: movie.poster_path 
                ? `https://image.tmdb.org/t/p/w500${movie.poster_path}` 
                : 'No_Image_Available.png',
            rating: movie.vote_average.toFixed(1),
            year: movie.release_date ? new Date(movie.release_date).getFullYear() : 'N/A',
            genre: getGenreName(movie.genre_ids[0])
        }));
        
        displayMovies(all_movies);
        displayTrendingMovies(trending_movies);

    } catch (error) {
        console.log('ვერ მოხერხდა ფილმების ჩატვირთვა');
    }
}

// genre ebi api responsidan wamovige da gadmovitane
function getGenreName(genreId) {
    const genres = {
        28: 'Action',
        12: 'Adventure',
        16: 'Animation',
        35: 'Comedy',
        80: 'Crime',
        99: 'Documentary',
        18: 'Drama',
        10751: 'Family',
        14: 'Fantasy',
        36: 'History',
        27: 'Horror',
        10402: 'Music',
        9648: 'Mystery',
        10749: 'Romance',
        878: 'Sci-Fi',
        10770: 'TV Movie',
        53: 'Thriller',
        10752: 'War',
        37: 'Western'
    };
    
    return genres[genreId] || 'Unknown';
}


function displayTrendingMovies(movies) {
    const trendingGrid = document.getElementById('trendingGrid');
    
    trendingGrid.innerHTML = '';
    
    movies.forEach((movie) => {
        trendingGrid.appendChild(createMovieCard(movie));
    });
}


function displayMovies(movies) {
    const moviesGrid = document.getElementById('moviesGrid');
    
    moviesGrid.innerHTML = '';
    
    movies.forEach((movie) => {
        moviesGrid.appendChild(createMovieCard(movie));
    });
}



function createMovieCard(movie) {
    const article = document.createElement('article');
    article.className = 'movie-card';

    article.innerHTML = `
        <div class="movie-poster">
            <img src="${movie.poster}" alt="${movie.title}">
            <div class="movie-rating">
                <svg class="star-icon" width="16" height="16" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="2">
                    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
                </svg>
                <span>${movie.rating}</span>
            </div>
        </div>
        <div class="movie-info">
            <h3 class="movie-title">${movie.title}</h3>
            <div class="movie-meta">
                <span>${movie.year}</span>
                <span class="movie-genre">${movie.genre}</span>
            </div>
            <button class="watch-btn">Watch Now</button>
        </div>
    `;
    
    return article;
}