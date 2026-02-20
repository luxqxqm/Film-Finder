const gallary = document.querySelector('.filmGallery');
const loader = document.querySelector('.loader');
export function createMarkup(arr) {
  const img = arr
    .map(
      ({ Poster, Title, Year }) => `
    <li class = "film-li">
    <div class = "poster">
    <img src = "${Poster}" alt = "${Title}"/>
    </div>
    <div class = "text">
    <h2 class = "title">${Title}</h2>
    <p class = "year">Year: ${Year}</p>
    </div>
    </li>
    `
    )
    .join('');
  gallary.insertAdjacentHTML('beforeend', img);
}

export function hideLoad() {
  loader.classList.add('hidden');
}

export function showLoad() {
  loader.classList.remove('hidden');
}

export function modalPreview() {}

export function modalOpen() {
  

}
