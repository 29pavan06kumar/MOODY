import songs  from "./songs.js";

const moodSelector = document.querySelector('.moodSelector');

const initialOptions = document.querySelector('.initialOptions');



const searchContainer = document.querySelector('.searchContainer');

const searchMood = document.querySelector('.searchMood');

searchMood.value= '';


const moods = document.querySelector('.js-mood-buttons');

const back = document.querySelector('.backButton');

const backsongs = document.querySelector('.backButtonsongs');

const songsList = document.querySelector('.songsList');

const tagline = document.querySelector('.tagLineSong')

const noResults = document.querySelector('.noResults')

//function displayMoods(){

//}
moodSelector.addEventListener('click',()=>{
  
  initialOptions.classList.add('hidden');
  moods.classList.remove('hidden');
  songsList.classList.add('hidden');


});

searchContainer.addEventListener('submit',(event)=>{
  event.preventDefault();

  const searchText = searchMood.value.trim();
 
  searchSongs(searchText);

  
  //shownoResults();
 //hidenoResults();


  initialOptions.classList.add('hidden');
  songsList.classList.remove('hidden');
  searchContainer.reset();

  backsongs.classList.remove('hidden');
 
  
  
  //tagline.classList.remove('hidden');
});






back.addEventListener('click',()=>{
  initialOptions.classList.remove('hidden');
  
  
})

backsongs.addEventListener('click',()=>{
  initialOptions.classList.remove('hidden');
  songsList.classList.add('hidden');
  backsongs.classList.add('hidden');
  tagline.classList.add('hidden');
  
})
/*moods.addEventListener('click',(event)=>{

  if (!event.target.classList.contains('moodButton')) {
    return;
  }

  moods.classList.add('hidden');
  songsList.classList.remove('hidden');
});*/

moods.addEventListener('click', (event) => {

  if (!event.target.classList.contains('moodButton')) {
    return;
  }

  const selectedMood = event.target.textContent.toLowerCase();

  const songlist = songs.filter((song) => {
    return song.mood === selectedMood;
  });

  displaySongs(songlist);
  hidenoResults();

  moods.classList.add('hidden');
  songsList.classList.remove('hidden');
  tagline.classList.remove('hidden');

   backsongs.classList.remove('hidden');


});

//function displaysongs(){
  //cons
  //const songlist = songs.filter((song)=>{
  // return song.mood === 'gym';
   // })





function displaySongs(songArray){
  const songResults = document.querySelector('.songResults');
  let songsHTML = '';

  songArray.forEach((song)=>{
    songsHTML += `
   
          
    <div class="Song">
            <img  class="cover" src="${song.cover}" >
            <div class="songName">
              <h3 class="songTitle">${song.title}</h3>
              <p class="artistName">${song.artist}</p>
            </div>
            <p class="songDuration">${song.duration}</p>
            <button class="playButton">&#9654;</button>
             
          </div>`

   
      
  })
 songResults.innerHTML = songsHTML;
};

//displaySongs(songlist);


function searchSongs(searchText) {

  const searchWords = searchText.toLowerCase();

  const matchingSongs = songs.filter((song) => {

    return song.keywords.some((keyword) => {
      return searchWords.includes(keyword);
    });

  });

  if(matchingSongs.length === 0){
    shownoResults();
  }else{
    hidenoResults();

  }
displaySongs(matchingSongs);
  
}

function shownoResults(){
  tagline.classList.add('hidden');
  noResults.classList.remove('hidden');
};

function hidenoResults(){
  noResults.classList.add('hidden');
  tagline.classList.remove('hidden');
};
