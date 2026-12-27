import {generatePhotosCollection} from './data.js';
import {renderPictures} from './pictures.js';

const photos = generatePhotosCollection();
renderPictures(photos);
