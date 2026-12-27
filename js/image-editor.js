const SCALE_STEP = 25;
const MIN_SCALE = 25;
const MAX_SCALE = 100;
const ORIGINAL_EFFECT = 'none';
const EFFECTS = {
  chrome: {filter: 'grayscale', min: 0, max: 1, step: 0.1, unit: ''},
  sepia: {filter: 'sepia', min: 0, max: 1, step: 0.1, unit: ''},
  marvin: {filter: 'invert', min: 0, max: 100, step: 1, unit: '%'},
  phobos: {filter: 'blur', min: 0, max: 3, step: 0.1, unit: 'px'},
  heat: {filter: 'brightness', min: 1, max: 3, step: 0.1, unit: ''}
};

const preview = document.querySelector('.img-upload__preview img');
const defaultPreview = preview.getAttribute('src');
const effectPreviews = document.querySelectorAll('.effects__preview');
const scaleValue = document.querySelector('.scale__control--value');
const effectLevel = document.querySelector('.img-upload__effect-level');
const effectValue = effectLevel.querySelector('.effect-level__value');
const slider = effectLevel.querySelector('.effect-level__slider');

const smallerButton = document.querySelector('.scale__control--smaller');
const biggerButton = document.querySelector('.scale__control--bigger');
const effectsList = document.querySelector('.effects__list');
let previewUrl = null;

const setPreview = (file) => {
  if (previewUrl) {
    URL.revokeObjectURL(previewUrl);
  }
  previewUrl = file ? URL.createObjectURL(file) : null;
  preview.src = previewUrl || defaultPreview;
  effectPreviews.forEach((element) => {
    element.style.backgroundImage = previewUrl ? `url("${previewUrl}")` : '';
  });
};

const setScale = (value) => {
  const scale = Math.max(MIN_SCALE, Math.min(MAX_SCALE, value));
  scaleValue.value = `${scale}%`;
  preview.style.transform = `scale(${scale / MAX_SCALE})`;
};

const onSmallerButtonClick = () => setScale(parseInt(scaleValue.value, 10) - SCALE_STEP);
const onBiggerButtonClick = () => setScale(parseInt(scaleValue.value, 10) + SCALE_STEP);

const setEffect = (name) => {
  if (slider.noUiSlider) {
    slider.noUiSlider.destroy();
  }

  const isOriginal = name === ORIGINAL_EFFECT;
  effectLevel.classList.toggle('hidden', isOriginal);
  if (isOriginal) {
    preview.style.filter = '';
    effectValue.value = '';
    return;
  }

  const {filter, min, max, step, unit} = EFFECTS[name];
  noUiSlider.create(slider, {
    range: {min, max},
    start: max,
    step,
    connect: 'lower',
    handleAttributes: [{'aria-label': 'Интенсивность эффекта'}]
  });

  const onSliderUpdate = ([value]) => {
    const level = Number(value);
    effectValue.value = level;
    preview.style.filter = `${filter}(${level}${unit})`;
  };
  slider.noUiSlider.on('update', onSliderUpdate);
};

const onEffectsChange = (evt) => setEffect(evt.target.value);

const openEditor = (file) => {
  setPreview(file);
  smallerButton.addEventListener('click', onSmallerButtonClick);
  biggerButton.addEventListener('click', onBiggerButtonClick);
  effectsList.addEventListener('change', onEffectsChange);
};

const resetEditor = () => {
  smallerButton.removeEventListener('click', onSmallerButtonClick);
  biggerButton.removeEventListener('click', onBiggerButtonClick);
  effectsList.removeEventListener('change', onEffectsChange);
  setPreview(null);
  setScale(MAX_SCALE);
  setEffect(ORIGINAL_EFFECT);
};

export {openEditor, resetEditor};
