import {debounce, getRandomNumber} from './util.js';

const RANDOM_PHOTOS_COUNT = 10;
const filters = document.querySelector('.img-filters');

const getRandomPhotos = (photos) => {
  const remaining = photos.slice();
  const result = [];

  while (result.length < RANDOM_PHOTOS_COUNT && remaining.length > 0) {
    const index = getRandomNumber(0, remaining.length - 1);
    const [photo] = remaining.splice(index, 1);
    result.push(photo);
  }

  return result;
};

const getFilteredPhotos = (photos, filter) => {
  switch (filter) {
    case 'filter-random':
      return getRandomPhotos(photos);
    case 'filter-discussed':
      return photos.slice().sort((a, b) => b.comments.length - a.comments.length);
    default:
      return photos;
  }
};

const initFilters = (photos, renderPictures) => {
  const updatePictures = debounce((filter) => renderPictures(getFilteredPhotos(photos, filter)));
  filters.classList.remove('img-filters--inactive');

  filters.addEventListener('click', (evt) => {
    const button = evt.target.closest('.img-filters__button');
    if (!button) {
      return;
    }

    filters.querySelector('.img-filters__button--active').classList.remove('img-filters__button--active');
    button.classList.add('img-filters__button--active');
    updatePictures(button.id);
  });
};

export {initFilters};
