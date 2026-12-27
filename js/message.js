import {isEscapeKey} from './util.js';

const templates = {
  error: document.querySelector('#error').content.firstElementChild,
  success: document.querySelector('#success').content.firstElementChild
};

const showMessage = (type) => {
  const message = templates[type].cloneNode(true);
  const button = message.querySelector(`.${type}__button`);
  const previousFocus = document.activeElement;

  const onWindowKeydown = (evt) => {
    if (isEscapeKey(evt)) {
      evt.stopPropagation();
      closeMessage();
    }
  };

  const onMessageClick = (evt) => {
    if (evt.target === message || button.contains(evt.target)) {
      closeMessage();
    }
  };

  function closeMessage() {
    message.remove();
    window.removeEventListener('keydown', onWindowKeydown, true);
    previousFocus.focus();
  }

  message.addEventListener('click', onMessageClick);
  window.addEventListener('keydown', onWindowKeydown, true);
  document.body.append(message);
  button.focus();
};

export {showMessage};
