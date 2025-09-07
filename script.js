const movies = [
    { title: "Avengers: Endgame", genre: "Action" },
    { title: "John Wick", genre: "Action" },
    { title: "The Hangover", genre: "Comedy" },
    { title: "Superbad", genre: "Comedy" },
    { title: "The Godfather", genre: "Drama" },
    { title: "Forrest Gump", genre: "Drama" },
    { title: "It", genre: "Horror" },
    { title: "The Conjuring", genre: "Horror" },
    { title: "The Notebook", genre: "Romance" },
    { title: "Titanic", genre: "Romance" }
];

const genreSelect = document.getElementById('genreSelect');
const recommendBtn = document.getElementById('recommendBtn');
const recommendations = document.getElementById('recommendations');

recommendBtn.addEventListener('click', () => {
    const selectedGenre = genreSelect.value;
    const recommended = movies.filter(movie => movie.genre === selectedGenre);

    recommendations.innerHTML = '';
    recommended.forEach(movie => {
        const li = document.createElement('li');
        li.textContent = movie.title;
        recommendations.appendChild(li);
    });

    if (recommended.length === 0) {
        recommendations.innerHTML = '<li>No movies found for this genre.</li>';
    }
});
