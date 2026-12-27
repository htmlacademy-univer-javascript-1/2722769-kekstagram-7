import {getPhotos} from './api.js';
import {renderPictures} from './pictures.js';
import {initFilters} from './filters.js';
import './form.js';

getPhotos()
  .then((photos) => {
    renderPictures(photos);
    initFilters(photos, renderPictures);
  })
  .catch(() => {
    document.querySelector('.data-error').classList.remove('hidden');
  });
