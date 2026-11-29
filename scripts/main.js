const moodSelector = document.querySelector('.moodSelector');

const initialOptions = document.querySelector('.initialOptions');

const moods = document.querySelector('.js-mood-buttons');

const back = document.querySelector('.backButton');

//function displayMoods(){

//}
moodSelector.addEventListener('click',()=>{
  
  initialOptions.classList.add('hidden');
  moods.classList.remove('hidden');

});


back.addEventListener('click',()=>{
  initialOptions.classList.remove('hidden');
  moods.classList.add('hidden');

})
