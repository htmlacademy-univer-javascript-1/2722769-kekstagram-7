import {openEditor, resetEditor} from './image-editor.js';
import {sendPhoto} from './api.js';
import {showMessage} from './message.js';
import {isEscapeKey, setModalVisibility} from './util.js';

const MAX_HASHTAGS = 5;
const MAX_COMMENT_LENGTH = 140;
const MAX_HASHTAG_LENGTH = 20;
const HASHTAG_PATTERN = /^#[\p{L}\p{Nd}]+$/u;
const TAGS_PATTERN = /\S+/gu;

const form = document.querySelector('.img-upload__form');
const fileInput = form.querySelector('.img-upload__input');
const overlay = form.querySelector('.img-upload__overlay');
const hashtags = form.querySelector('.text__hashtags');
const description = form.querySelector('.text__description');
const textFields = [hashtags, description];
const submitButton = form.querySelector('.img-upload__submit');
const cancelButton = form.querySelector('.img-upload__cancel');
let uploadController = null;
let hashtagError = '';

const pristine = new Pristine(form, {
  classTo: 'img-upload__field-wrapper',
  errorTextParent: 'img-upload__field-wrapper',
  errorTextClass: 'img-upload__error'
});

const getHashtagError = (value) => {
  const tags = value.match(TAGS_PATTERN) || [];
  if (tags.length > MAX_HASHTAGS) {
    return `Укажите не больше ${MAX_HASHTAGS} хештегов.`;
  }

  const uniqueTags = new Set();
  for (const tag of tags) {
    if (!HASHTAG_PATTERN.test(tag) || tag.length > MAX_HASHTAG_LENGTH) {
      return `Начните хештег с #, используйте только буквы и цифры. Максимум ${MAX_HASHTAG_LENGTH} символов вместе с #.`;
    }
    const normalizedTag = tag.toLowerCase();
    if (uniqueTags.has(normalizedTag)) {
      return 'Хештеги не должны повторяться.';
    }
    uniqueTags.add(normalizedTag);
  }
  return '';
};

const validateHashtags = (value) => {
  hashtagError = getHashtagError(value);
  return !hashtagError;
};

pristine.addValidator(hashtags, validateHashtags, () => hashtagError);
pristine.addValidator(description,
  (value) => value.length <= MAX_COMMENT_LENGTH,
  `Сократите комментарий до ${MAX_COMMENT_LENGTH} символов.`
);

const onDocumentKeydown = (evt) => {
  if (isEscapeKey(evt) && !textFields.includes(document.activeElement)) {
    form.reset();
  }
};

const onFileInputChange = () => {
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
  openEditor(file);
  setModalVisibility(overlay, true);
  cancelButton.focus();
  document.addEventListener('keydown', onDocumentKeydown);
};

const onFormReset = () => {
  if (uploadController) {
    uploadController.abort();
  }
  setModalVisibility(overlay, false);
  resetEditor();
  document.removeEventListener('keydown', onDocumentKeydown);
  pristine.reset();
  textFields.forEach((field) => {
    field.removeAttribute('aria-invalid');
    field.removeAttribute('aria-describedby');
  });
  fileInput.focus();
};

const onFormSubmit = async (evt) => {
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
};

fileInput.addEventListener('change', onFileInputChange);
form.addEventListener('reset', onFormReset);
form.addEventListener('submit', onFormSubmit);
