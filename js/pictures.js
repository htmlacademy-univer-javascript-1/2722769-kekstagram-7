import {openBigPicture} from './big-picture.js';

const picturesList = document.querySelector('.pictures__list');
const pictureTemplate = document.querySelector('#picture').content.querySelector('.picture');

const createPicture = (photo) => {
  const picture = pictureTemplate.cloneNode(true);
  const image = picture.querySelector('.picture__img');
  const likes = picture.querySelector('.picture__likes');

  image.src = photo.url;
  image.alt = photo.description;
  likes.textContent = photo.likes;
  picture.querySelector('.picture__comments').textContent = photo.comments.length;

  const onPictureClick = (evt) => {
    evt.preventDefault();
    openBigPicture(photo, picture, likes);
  };

  picture.addEventListener('click', onPictureClick);
  return picture;
};

const createGallery = (photos) => {
  const thumbnails = new Map();
  photos.forEach((photo) => thumbnails.set(photo, createPicture(photo)));

  const renderPictures = (visiblePhotos) => {
    const fragment = document.createDocumentFragment();
    visiblePhotos.forEach((photo) => fragment.append(thumbnails.get(photo)));
    picturesList.replaceChildren(fragment);
  };

  return renderPictures;
};

export {createGallery};
