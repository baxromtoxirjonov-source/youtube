// import axios from 'axios';

const API_KEY = '04d1fc5ca9msh33e28ee918cafc6p1ba015jsn05a192551ffc';
const BASE_URL = 'https://youtube-v31.p.rapidapi.com/search';

async function searchVideos(query) {
  const options = {
    method: 'GET',
    url: BASE_URL,
    params: {
      q: query,
      part: 'id,snippet',
      type: 'video',
      maxResults: '50'
    },
    headers: {
      'x-rapidapi-key': API_KEY,
      'x-rapidapi-host': 'youtube-v31.p.rapidapi.com',
      'Content-Type': 'application/json'
    }
  };

  try {
    const response = await axios.request(options);
    displayVideos(response.data.items);
  } catch (error) {
    console.error(error);
  }
}

function displayVideos(videos) {
  const container = document.getElementById('videosContainer');
  container.innerHTML = ''; // Oldingi natijalarni tozalash

  videos.forEach(video => {
    const videoElement = document.createElement('div');
    videoElement.className = 'card bg-base-200 shadow-md';
    videoElement.innerHTML = `
      <figure>
        <img src="${video.snippet.thumbnails.high.url}" alt="${video.snippet.title}" class="w-full h-48 object-cover cursor-pointer" onclick="window.open('https://www.youtube.com/watch?v=${video.id.videoId}', '_blank')" />
      </figure>
      <div class="card-body">
        <h2 class="card-title text-sm">${video.snippet.title}</h2>
        <p class="text-xs text-gray-500">${video.snippet.channelTitle}</p>
      </div>
    `;
    container.appendChild(videoElement);
  });
}

// Sahifani yuklanganda default qidiruv
document.addEventListener('DOMContentLoaded', () => {
  searchVideos('javascript tutorial'); // Default qidiruv

  const searchBtn = document.getElementById('searchBtn');
  const searchInput = document.getElementById('searchInput');

  searchBtn.addEventListener('click', () => {
    const query = searchInput.value.trim();
    if (query) {
      searchVideos(query);
    }
  });

  searchInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
      const query = searchInput.value.trim();
      if (query) {
        searchVideos(query);
      }
    }
  });
});