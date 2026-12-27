import {isEscapeKey, setModalVisibility} from './util.js';

const COMMENTS_PER_PAGE = 5;

const bigPicture = document.querySelector('.big-picture');
const image = bigPicture.querySelector('.big-picture__img img');
const caption = bigPicture.querySelector('.social__caption');
const likesCount = bigPicture.querySelector('.likes-count');
const commentsCount = bigPicture.querySelector('.social__comment-total-count');
const commentsShown = bigPicture.querySelector('.social__comment-shown-count');
const commentsLoader = bigPicture.querySelector('.comments-loader');
const commentsList = bigPicture.querySelector('.social__comments');
const commentTemplate = commentsList.querySelector('.social__comment');
const closeButton = bigPicture.querySelector('.big-picture__cancel');
const commentInput = bigPicture.querySelector('.social__footer-text');

const createComment = (comment) => {
  const element = commentTemplate.cloneNode(true);
  const avatar = element.querySelector('.social__picture');
  avatar.src = comment.avatar;
  avatar.alt = comment.name;
  element.querySelector('.social__text').textContent = comment.message;
  return element;
};

const renderNextComments = (comments) => {
  const start = commentsList.childElementCount;
  const fragment = document.createDocumentFragment();

  const nextComments = comments.slice(start, start + COMMENTS_PER_PAGE);
  nextComments.forEach((comment) => fragment.append(createComment(comment)));

  commentsList.append(fragment);
  commentsShown.textContent = commentsList.childElementCount;
  commentsLoader.classList.toggle('hidden', commentsList.childElementCount >= comments.length);
};

const renderLikes = ({likes, isLiked = false}) => {
  likesCount.textContent = likes;
  likesCount.classList.toggle('likes-count--active', isLiked);
  likesCount.setAttribute('aria-pressed', isLiked);
};

const renderPhoto = (photo) => {
  image.src = photo.url;
  image.alt = photo.description;
  caption.textContent = photo.description;
  renderLikes(photo);
  commentsList.replaceChildren();
  commentsCount.textContent = photo.comments.length;
  renderNextComments(photo.comments);
};

const toggleLike = (photo, thumbnailLikes) => {
  photo.isLiked = !photo.isLiked;
  photo.likes += photo.isLiked ? 1 : -1;
  renderLikes(photo);
  thumbnailLikes.textContent = photo.likes;
};

const openBigPicture = (photo, thumbnail, thumbnailLikes) => {
  if (!bigPicture.classList.contains('hidden')) {
    return;
  }
  renderPhoto(photo);
  setModalVisibility(bigPicture, true);
  bigPicture.scrollTop = 0;

  const onCommentsLoaderClick = () => renderNextComments(photo.comments);
  const onLikeClick = () => toggleLike(photo, thumbnailLikes);

  const onCloseButtonClick = () => closeBigPicture();
  const onDocumentKeydown = (evt) => {
    if (isEscapeKey(evt)) {
      evt.preventDefault();
      closeBigPicture();
    }
  };

  function closeBigPicture() {
    setModalVisibility(bigPicture, false);
    commentInput.value = '';
    document.removeEventListener('keydown', onDocumentKeydown);
    closeButton.removeEventListener('click', onCloseButtonClick);
    likesCount.removeEventListener('click', onLikeClick);
    commentsLoader.removeEventListener('click', onCommentsLoaderClick);
    thumbnail.focus();
  }

  document.addEventListener('keydown', onDocumentKeydown);
  closeButton.addEventListener('click', onCloseButtonClick);
  likesCount.addEventListener('click', onLikeClick);
  commentsLoader.addEventListener('click', onCommentsLoaderClick);
  closeButton.focus();
};

export {openBigPicture};
