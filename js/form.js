import {setPreview} from './image-editor.js';
import {sendPhoto} from './api.js';
import {showMessage} from './message.js';

const MAX_HASHTAGS = 5;
const MAX_COMMENT_LENGTH = 140;
const HASHTAG_PATTERN = /^#[\p{L}\p{Nd}]{1,19}$/u;

const form = document.querySelector('.img-upload__form');
const fileInput = form.querySelector('.img-upload__input');
const overlay = form.querySelector('.img-upload__overlay');
const hashtags = form.querySelector('.text__hashtags');
const description = form.querySelector('.text__description');
const submitButton = form.querySelector('.img-upload__submit');
let uploadController = null;

const pristine = new Pristine(form, {
  classTo: 'img-upload__field-wrapper',
  errorTextParent: 'img-upload__field-wrapper',
  errorTextClass: 'img-upload__error'
});

const getHashtags = (value) => value.trim().split(/\s+/).filter(Boolean);

const areHashtagsUnique = (value) => {
  const tags = getHashtags(value.toLowerCase());
  return new Set(tags).size === tags.length;
};

pristine.addValidator(hashtags,
  (value) => getHashtags(value).every((tag) => HASHTAG_PATTERN.test(tag)),
  'Начните каждый хештег с # и добавьте от 1 до 19 букв или цифр. Разделяйте хештеги пробелами.'
);
pristine.addValidator(hashtags,
  (value) => getHashtags(value).length <= MAX_HASHTAGS,
  `Укажите не больше ${MAX_HASHTAGS} хештегов.`
);
pristine.addValidator(hashtags, areHashtagsUnique, 'Хештеги не должны повторяться.');
pristine.addValidator(description,
  (value) => value.length <= MAX_COMMENT_LENGTH,
  `Сократите комментарий до ${MAX_COMMENT_LENGTH} символов.`
);

const onDocumentKeydown = (evt) => {
  if (evt.key === 'Escape' && document.activeElement !== hashtags && document.activeElement !== description) {
    form.reset();
  }
};

fileInput.addEventListener('change', () => {
  const [file] = fileInput.files;
  if (!file) {
    return;
  }
  if (file.type && !file.type.startsWith('image/')) {
    fileInput.value = '';
    fileInput.setCustomValidity('Выберите файл изображения.');
    fileInput.reportValidity();
    fileInput.setCustomValidity('');
    return;
  }
  setPreview(file);
  overlay.classList.remove('hidden');
  document.body.classList.add('modal-open');
  document.addEventListener('keydown', onDocumentKeydown);
});

form.addEventListener('reset', () => {
  if (uploadController) {
    uploadController.abort();
  }
  overlay.classList.add('hidden');
  document.body.classList.remove('modal-open');
  document.removeEventListener('keydown', onDocumentKeydown);
  pristine.reset();
});

form.addEventListener('submit', async (evt) => {
  evt.preventDefault();
  if (submitButton.disabled || !pristine.validate()) {
    return;
  }

  submitButton.disabled = true;
  uploadController = new AbortController();
  try {
    await sendPhoto(new FormData(form), uploadController.signal);
  } catch (error) {
    if (error.name !== 'AbortError') {
      showMessage('error');
    }
    return;
  } finally {
    uploadController = null;
    submitButton.disabled = false;
  }

  form.reset();
  showMessage('success');
});
