const element = document.querySelector('#list');
const choices = new Choices(element);
const sortBtn = document.querySelector('.sort-btn');
const validate = new JustValidate('#film-form')

function addFilmToLocalStorage(film) {
    const films = JSON.parse(localStorage.getItem('films')) || [];
    films.push(film)
    localStorage.setItem('films', JSON.stringify(films));

    renderTable();
}

function renderTable() {
    const films = JSON.parse(localStorage.getItem('films')) || [];
    const filmTableBody = document.querySelector('#film-tbody');

    filmTableBody.innerHTML = "";

    films.forEach((film, index) => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${film.title}</td>
            <td>${film.genre}</td>
            <td>${film.releaseYear}</td>
            <td>${film.isWatched ? "Да" : "Нет"}</td>
            <td>
                <button onclick="editFilm(${film.id})">Редактировать</button>
                <button onclick="deleteFilm(${film.id})">Удалить</button>
            </td>
        `;
        filmTableBody.appendChild(row);
    });

}

function deleteFilm(id) {
    let films = JSON.parse(localStorage.getItem('films')) || [];
    films = films.filter(film => film.id !== id);
    localStorage.setItem('films', JSON.stringify(films));
    renderTable();
}

function editFilm(id) {
    const films = JSON.parse(localStorage.getItem('films')) || [];
    const film = films.find(f => f.id === id);

    document.querySelector('#title').value = film.title;
    document.querySelector('#genre').value = film.genre;
    document.querySelector('#releaseYear').value = film.releaseYear;
    document.querySelector('#isWatched').checked = film.isWatched;
    
    document.querySelector('#add-btn').style.display = 'none';
    
    document.querySelector('#update-btn').style.display = 'inline-block';
    document.querySelector('#cancel-btn').style.display = 'inline-block';
    
    document.querySelector('#update-btn').dataset.id = id;
}

function updateFilm() {
    const films = JSON.parse(localStorage.getItem('films')) || [];
    const id = Number(document.querySelector('#update-btn').dataset.id);
    const film = films.find(f => f.id === id);
    
    film.title = document.querySelector('#title').value;
    film.genre = document.querySelector('#genre').value;
    film.releaseYear = document.querySelector('#releaseYear').value;
    film.isWatched = document.querySelector('#isWatched').checked;
    
    localStorage.setItem('films', JSON.stringify(films));
    renderTable();
    
    document.querySelector('#film-form').reset();
    document.querySelector('#add-btn').style.display = 'inline-block';
    document.querySelector('#update-btn').style.display = 'none';
    document.querySelector('#cancel-btn').style.display = 'none';
    delete document.querySelector('#update-btn').dataset.id;
}

function cancelEdit() {
    document.querySelector('#film-form').reset();
    document.querySelector('#add-btn').style.display = 'inline-block';
    document.querySelector('#update-btn').style.display = 'none';
    document.querySelector('#cancel-btn').style.display = 'none';
    delete document.querySelector('#update-btn').dataset.id;
}

sortBtn.addEventListener('click', function() {
    const sortBy = element.value;

    let films = JSON.parse(localStorage.getItem('films')) || [];

    if (sortBy === 'name') {
        films.sort((a, b) => a.title.localeCompare(b.title));
    } 
    else if (sortBy === 'janr') {
        films.sort((a, b) => a.genre.localeCompare(b.genre));
    } 
    else if (sortBy === 'date') {
        films.sort((a, b) => Number(a.releaseYear) - Number(b.releaseYear));
    }

    localStorage.setItem('films', JSON.stringify(films));
    renderTable();
});

validate.addField('#title', [
    {
        rule: 'required',
        errorMessage: 'Введите название',
    },
]);

validate.addField('#genre', [
    {
        rule: 'required',
        errorMessage: 'Введите Жанр',
    },
]);

validate.addField('#releaseYear', [
    {
        rule: 'required',
        errorMessage: 'Введите Дату',
    },
    {
        rule: 'number',
        errorMessage: 'только числа',
    },
    {
        rule: 'maxNumber',
        value: 2027,
        errorMessage: 'Максимум 2027 год',
    },
    {
        rule: 'minNumber',
        value: 1900,
        errorMessage: 'минимум 1900 год',
    },
]);

validate.onSuccess(function() {
    const title = document.querySelector('#title').value;
    const genre = document.querySelector('#genre').value;
    const releaseYear = document.querySelector('#releaseYear').value;
    const isWatched = document.querySelector('#isWatched').checked;

    const film = {
        id: Math.random(),
        title: title,
        genre: genre,
        releaseYear: releaseYear,
        isWatched: isWatched,
    };

    addFilmToLocalStorage(film);

    document.querySelector('#film-form').reset();
})

document.querySelector('#update-btn').addEventListener('click', updateFilm);
document.querySelector('#cancel-btn').addEventListener('click', cancelEdit);

renderTable()