import {getPhotos} from './api.js';
import {createGallery} from './pictures.js';
import {initFilters} from './filters.js';
import './form.js';

const initGallery = async () => {
  let photos;
  try {
    photos = await getPhotos();
  } catch (error) {
    const errorTemplate = document.querySelector('#data-error');
    errorTemplate.replaceWith(errorTemplate.content);
    return;
  }

  const renderPictures = createGallery(photos);
  renderPictures(photos);
  initFilters(photos, renderPictures);
};

const onWindowLoad = () => {
  requestAnimationFrame(initGallery);
};

window.addEventListener('load', onWindowLoad, {once: true});
