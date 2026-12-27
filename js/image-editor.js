const SCALE_STEP = 25;
const MIN_SCALE = 25;
const MAX_SCALE = 100;
const EFFECTS = {
  chrome: {filter: 'grayscale', min: 0, max: 1, step: 0.1, unit: ''},
  sepia: {filter: 'sepia', min: 0, max: 1, step: 0.1, unit: ''},
  marvin: {filter: 'invert', min: 0, max: 100, step: 1, unit: '%'},
  phobos: {filter: 'blur', min: 0, max: 3, step: 0.1, unit: 'px'},
  heat: {filter: 'brightness', min: 1, max: 3, step: 0.1, unit: ''}
};

const form = document.querySelector('.img-upload__form');
const preview = form.querySelector('.img-upload__preview img');
const defaultPreview = preview.getAttribute('src');
const effectPreviews = form.querySelectorAll('.effects__preview');
let previewUrl = null;
const scaleValue = form.querySelector('.scale__control--value');
const effectLevel = form.querySelector('.img-upload__effect-level');
const effectValue = effectLevel.querySelector('.effect-level__value');
const slider = effectLevel.querySelector('.effect-level__slider');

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
  preview.style.transform = `scale(${scale / 100})`;
};

form.querySelector('.scale__control--smaller').addEventListener('click', () => {
  setScale(parseInt(scaleValue.value, 10) - SCALE_STEP);
});

form.querySelector('.scale__control--bigger').addEventListener('click', () => {
  setScale(parseInt(scaleValue.value, 10) + SCALE_STEP);
});

const setEffect = (name) => {
  if (slider.noUiSlider) {
    slider.noUiSlider.destroy();
  }

  effectLevel.classList.toggle('hidden', name === 'none');
  if (name === 'none') {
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

  slider.noUiSlider.on('update', (values) => {
    const level = Number(values[0]);
    effectValue.value = level;
    preview.style.filter = `${filter}(${level}${unit})`;
  });
};

form.querySelector('.effects__list').addEventListener('change', (evt) => {
  setEffect(evt.target.value);
});

form.addEventListener('reset', () => {
  setPreview(null);
  setScale(MAX_SCALE);
  setEffect('none');
});

export {setPreview};
