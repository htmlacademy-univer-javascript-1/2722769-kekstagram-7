import {getPhotos} from './api.js';
import {renderPictures} from './pictures.js';
import './form.js';

getPhotos()
  .then(renderPictures)
  .catch(() => {
    document.querySelector('.data-error').classList.remove('hidden');
  });
