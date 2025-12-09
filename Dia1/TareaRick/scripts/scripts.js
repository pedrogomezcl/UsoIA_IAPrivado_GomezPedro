
document.addEventListener("DOMContentLoaded", (event) => {
    console.log("DOM fully loaded and parsed");
    const API_URL = 'https://rickandmortyapi.com/api/character';
    const searchInput = document.getElementById('searchInput__search-box');
    const searchBtn = document.getElementById('searchInput__searchBtn');
    const resultsContainer = document.getElementById('resultsContainer');

    function getStatusClass(status) {
        return `status-${status.toLowerCase()}`;
    }


    function renderCharacters(characters) {
        if (characters.length === 0) {
            resultsContainer.innerHTML = '<div class="no-results">No se encontraron personajes</div>';
            return;
        }

        const html = `
                <div class="characters-grid">
                    ${characters.map(char => `
                        <div class="character-card">
                            <img src="${char.image}" alt="${char.name}" class="character-image">
                            <div class="character-name">${char.name}</div>
                            <div class="character-status ${getStatusClass(char.status)}">
                                Estado: ${char.status}
                            </div>
                        </div>
                    `).join('')}
                </div>
            `;

        resultsContainer.innerHTML = html;
    }

    async function searchCharacters(query) {
        resultsContainer.innerHTML = '<div class="loading">Buscando personajes...</div>';

        try {
            const response = await fetch(`${API_URL}/?name=${query}`);
            const data = await response.json();

            if (data.results) {
                renderCharacters(data.results);
            } else {
                resultsContainer.innerHTML = '<div class="no-results">No se encontraron personajes</div>';
            }
        } catch (error) {
            console.error('Error:', error);
            resultsContainer.innerHTML = '<div class="no-results">Error al buscar personajes. Mostrando datos de ejemplo...</div>';
            setTimeout(() => renderCharacters(exampleCharacters), 1000);
        }
    }

    searchBtn.addEventListener('click', function () {
        const query = searchInput.value.trim();
        if (query) {
            searchCharacters(query);
        }
    });

    searchInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            const query = searchInput.value.trim();
            if (query) {
                searchCharacters(query);
            }
        }
    });
});
// Búsqueda inicial
//searchCharacters('Rick');