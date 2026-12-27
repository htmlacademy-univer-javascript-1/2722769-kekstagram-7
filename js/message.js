const showMessage = (type) => {
  const message = document.querySelector(`#${type}`).content.firstElementChild.cloneNode(true);
  const button = message.querySelector(`.${type}__button`);
  const previousFocus = document.activeElement;

  function closeMessage() {
    message.remove();
    window.removeEventListener('keydown', onMessageKeydown, true);
    previousFocus.focus();
  }

  function onMessageKeydown(evt) {
    if (evt.key === 'Escape') {
      evt.stopPropagation();
      closeMessage();
    }
  }

  button.addEventListener('click', closeMessage);
  message.addEventListener('click', (evt) => {
    if (evt.target === message) {
      closeMessage();
    }
  });
  window.addEventListener('keydown', onMessageKeydown, true);
  document.body.append(message);
  button.focus();
};

export {showMessage};
