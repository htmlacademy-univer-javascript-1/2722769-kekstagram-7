import {getPhotos} from './api.js';
import {createGallery} from './pictures.js';
import {initFilters} from './filters.js';
import './form.js';

const initGallery = async () => {
  try {
    const photos = await getPhotos();
    const renderPictures = createGallery(photos);
    renderPictures(photos);
    initFilters(photos, renderPictures);
  } catch (error) {
    document.querySelector('.data-error').classList.remove('hidden');
  }
};

initGallery();
