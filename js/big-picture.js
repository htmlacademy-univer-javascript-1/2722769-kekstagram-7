const bigPicture = document.querySelector('.big-picture');
const image = bigPicture.querySelector('.big-picture__img img');
const caption = bigPicture.querySelector('.social__caption');
const likesCount = bigPicture.querySelector('.likes-count');
const commentsCount = bigPicture.querySelector('.comments-count');
const commentsList = bigPicture.querySelector('.social__comments');
const commentTemplate = commentsList.querySelector('.social__comment');
const closeButton = bigPicture.querySelector('.big-picture__cancel');

const renderComments = (comments) => {
  const fragment = document.createDocumentFragment();

  comments.forEach((comment) => {
    const element = commentTemplate.cloneNode(true);
    const avatar = element.querySelector('.social__picture');
    avatar.src = comment.avatar;
    avatar.alt = comment.name;
    element.querySelector('.social__text').textContent = comment.message;
    fragment.append(element);
  });

  commentsList.replaceChildren(fragment);
  commentsList.scrollTop = 0;
  commentsCount.textContent = comments.length;
};

const openBigPicture = (photo, thumbnail) => {
  if (!bigPicture.classList.contains('hidden')) {
    return;
  }

  image.src = photo.url;
  image.alt = photo.description;
  caption.textContent = photo.description;
  renderComments(photo.comments);
  bigPicture.querySelector('.social__comment-count').classList.add('hidden');
  bigPicture.querySelector('.comments-loader').classList.add('hidden');

  const updateLikes = () => {
    likesCount.textContent = photo.likes;
    likesCount.classList.toggle('likes-count--active', Boolean(photo.isLiked));
    likesCount.setAttribute('aria-pressed', Boolean(photo.isLiked));
    thumbnail.querySelector('.picture__likes').textContent = photo.likes;
  };

  const onLikeClick = () => {
    photo.isLiked = !photo.isLiked;
    photo.likes += photo.isLiked ? 1 : -1;
    updateLikes();
  };

  function closeBigPicture() {
    bigPicture.classList.add('hidden');
    document.body.classList.remove('modal-open');
    bigPicture.querySelector('.social__footer-text').value = '';
    document.removeEventListener('keydown', onDocumentKeydown);
    closeButton.removeEventListener('click', closeBigPicture);
    likesCount.removeEventListener('click', onLikeClick);
    thumbnail.focus();
  }

  function onDocumentKeydown(evt) {
    if (evt.key === 'Escape') {
      evt.preventDefault();
      closeBigPicture();
    }
  }

  updateLikes();
  bigPicture.classList.remove('hidden');
  document.body.classList.add('modal-open');
  document.addEventListener('keydown', onDocumentKeydown);
  closeButton.addEventListener('click', closeBigPicture);
  likesCount.addEventListener('click', onLikeClick);
  closeButton.focus();
};

export {openBigPicture};
