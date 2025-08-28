import './styles/main.scss';
import row from './assets/images/row.png';

const container = document.getElementById('image-container');

const img = document.createElement('img');
img.src = row;
img.alt = 'row example';
container.appendChild(img);