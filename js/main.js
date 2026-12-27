import {generatePhotosCollection} from './data.js';
import {renderPictures} from './pictures.js';
import './form.js';

const photos = generatePhotosCollection();
renderPictures(photos);
