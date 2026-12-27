import {debounce} from './util.js';

const RANDOM_PHOTOS_COUNT = 10;
const ACTIVE_CLASS = 'img-filters__button--active';
const filters = document.querySelector('.img-filters');

const getRandomPhotos = (photos) => {
  const remainingPhotos = photos.slice();
  const randomPhotos = [];

  while (randomPhotos.length < RANDOM_PHOTOS_COUNT && remainingPhotos.length > 0) {
    const index = Math.floor(Math.random() * remainingPhotos.length);
    const [photo] = remainingPhotos.splice(index, 1);
    randomPhotos.push(photo);
  }

  return randomPhotos;
};

const compareByComments = (firstPhoto, secondPhoto) => secondPhoto.comments.length - firstPhoto.comments.length;

const initFilters = (photos, onFilterChange) => {
  const discussedPhotos = photos.slice().sort(compareByComments);
  const buttonsTemplate = filters.querySelector('#filter-buttons');
  buttonsTemplate.replaceWith(buttonsTemplate.content);
  let activeButton = filters.querySelector(`.${ACTIVE_CLASS}`);
  const updatePictures = debounce((filter) => {
    if (filter === 'filter-random') {
      onFilterChange(getRandomPhotos(photos));
      return;
    }
    onFilterChange(filter === 'filter-discussed' ? discussedPhotos : photos);
  });

  const onFiltersClick = (evt) => {
    const button = evt.target.closest('.img-filters__button');
    if (!button) {
      return;
    }

    if (button !== activeButton) {
      activeButton.classList.remove(ACTIVE_CLASS);
      button.classList.add(ACTIVE_CLASS);
      activeButton = button;
    }
    updatePictures(button.id);
  };

  filters.addEventListener('click', onFiltersClick);
  filters.classList.remove('img-filters--inactive');
};

export {initFilters};
