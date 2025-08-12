
const MOVIES = [
  {
    id: 1,
    title: "The Matrix",
    year: 1999,
    overview: "A computer hacker learns about the true nature of reality and his role in the war against its controllers.",
    poster: "https://image.tmdb.org/t/p/w500/f89U3ADr1oiB1s9GkdPOEpXUk5H.jpg",
    backdrop: "https://image.tmdb.org/t/p/original/7u3pxc0K1wx32IleAkLv78MKgrw.jpg"
  },
  {
    id: 2,
    title: "Inception",
    year: 2010,
    overview: "A thief who steals corporate secrets through dream-sharing technology is given the inverse task of planting an idea.",
   poster: "inception.webp",
backdrop: ""
  },
  {
    id: 3,
    title: "Interstellar",
    year: 2014,
    overview: "A team of explorers travel through a wormhole in space in an attempt to ensure humanity's survival.",
    poster: "https://image.tmdb.org/t/p/w500/rAiYTfKGqDCRIIqo664sY9XZIvQ.jpg",
    backdrop: "https://image.tmdb.org/t/p/original/nBNZadXqJSdt05SHLqgT0HuC5Gm.jpg"
  },
  {
    id: 4,
    title: "The Dark Knight",
    year: 2008,
    overview: "Batman faces the Joker, a criminal mastermind who seeks to create chaos in Gotham City.",
    poster: "https://image.tmdb.org/t/p/w500/qJ2tW6WMUDux911r6m7haRef0WH.jpg",
    backdrop: "https://image.tmdb.org/t/p/original/1hRoyzDtpgMU7Dz4JF22RANzQO7.jpg"
  },
  {
    id: 5,
    title: "Parasite",
    year: 2019,
    overview: "Greed and class discrimination threaten the newly formed symbiotic relationship between the wealthy Park family and the destitute Kim clan.",
    poster: "https://image.tmdb.org/t/p/w500/7IiTTgloJzvGI1TAYymCfbfl3vT.jpg",
    backdrop: "https://image.tmdb.org/t/p/original/7IiTTgloJzvGI1TAYymCfbfl3vT.jpg"
  }
];

const ROWS = [
  { id: 'popular', title: 'Popular Movies', items: MOVIES },
  { id: 'trending', title: 'Trending Now', items: MOVIES.slice().reverse() },
  { id: 'recommended', title: 'Recommended for you', items: MOVIES }
];

const rowsEl = document.getElementById('rows');
const hero = document.getElementById('hero');
const heroTitle = document.getElementById('hero-title');
const heroOverview = document.getElementById('hero-overview');
const searchInput = document.getElementById('searchInput');

const modal = document.getElementById('modal');
const closeModal = document.getElementById('closeModal');
const modalPoster = document.getElementById('modalPoster');
const modalTitle = document.getElementById('modalTitle');
const modalOverview = document.getElementById('modalOverview');
const modalYear = document.getElementById('modalYear');
const favBtn = document.getElementById('favBtn');
const viewFavs = document.getElementById('view-favs');

let currentItem = null;

function buildRows(data){
  rowsEl.innerHTML = '';
  data.forEach(row => {
    const rowEl = document.createElement('section');
    rowEl.className = 'row';
    rowEl.innerHTML = `<h3>${row.title}</h3><div class="cards"></div>`;
    const cards = rowEl.querySelector('.cards');
    row.items.forEach(item => {
      const card = document.createElement('div');
      card.className = 'card';
      card.innerHTML = `<img loading="lazy" src="${item.poster}" alt="${item.title}"><p>${item.title}</p>`;
      card.addEventListener('click',()=> openModal(item));
      cards.appendChild(card);
    });
    rowsEl.appendChild(rowEl);
  });
}

function openModal(item){
  currentItem = item;
  modalPoster.src = item.poster;
  modalTitle.textContent = item.title;
  modalOverview.textContent = item.overview;
  modalYear.textContent = item.year;
  favBtn.textContent = isFavorite(item.id)? 'Remove Favorite' : 'Add to Favorites';
  modal.classList.remove('hidden');
}

function closeModalFn(){
  modal.classList.add('hidden');
}

function isFavorite(id){
  const fav = JSON.parse(localStorage.getItem('myflix_favs') || '[]');
  return fav.includes(id);
}

function toggleFavorite(){
  if(!currentItem) return;
  const fav = JSON.parse(localStorage.getItem('myflix_favs') || '[]');
  const idx = fav.indexOf(currentItem.id);
  if(idx === -1){
    fav.push(currentItem.id);
    favBtn.textContent = 'Remove Favorite';
  } else {
    fav.splice(idx,1);
    favBtn.textContent = 'Add to Favorites';
  }
  localStorage.setItem('myflix_favs', JSON.stringify(fav));
}

function showFavorites(){
  const fav = JSON.parse(localStorage.getItem('myflix_favs') || '[]');
  const favItems = MOVIES.filter(m => fav.includes(m.id));
  buildRows([{ id:'favs', title:'My Favorites', items: favItems }]);
  if(favItems.length===0){
    rowsEl.innerHTML = '<p style="padding:20px;color:#bbb">No favorites yet. Click any card and add to favorites.</p>';
  }
  window.scrollTo({top:0, behavior:'smooth'});
}

function setHero(item){
  if(!item) item = MOVIES[0];
  hero.style.backgroundImage = `url(${item.backdrop})`;
  heroTitle.textContent = item.title;
  heroOverview.textContent = item.overview;
}

searchInput.addEventListener('input', (e)=>{
  const q = e.target.value.toLowerCase().trim();
  if(!q){
    buildRows(ROWS);
    setHero();
    return;
  }
  const filtered = MOVIES.filter(m => m.title.toLowerCase().includes(q));
  buildRows([{id:'search', title:`Search results (${filtered.length})`, items: filtered}]);
  if(filtered[0]) setHero(filtered[0]);
});

closeModal.addEventListener('click', closeModalFn);
modal.addEventListener('click', (e)=>{ if(e.target===modal) closeModalFn(); });
favBtn.addEventListener('click', toggleFavorite);
viewFavs.addEventListener('click', showFavorites);


buildRows(ROWS);
setHero(MOVIES[0]);
