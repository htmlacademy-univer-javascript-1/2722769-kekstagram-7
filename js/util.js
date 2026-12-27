const DEBOUNCE_DELAY = 500;

const isEscapeKey = (evt) => evt.key === 'Escape';

const setModalVisibility = (modal, isOpen) => {
  modal.classList.toggle('hidden', !isOpen);
  document.body.classList.toggle('modal-open', isOpen);
};

// Источник: https://www.freecodecamp.org/news/javascript-debounce-example
const debounce = (callback, timeoutDelay = DEBOUNCE_DELAY) => {
  let timeoutId;

  return (...args) => {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => callback(...args), timeoutDelay);
  };
};

export {debounce, isEscapeKey, setModalVisibility};
