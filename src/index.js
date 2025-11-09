import './styles/main.css';
import logo from './assets/images/logo.svg';
import _ from 'lodash';

const root = document.querySelector('#root');

const heading = document.createElement('h1');
heading.textContent = _.upperFirst('webpack demo з оптимізованими збірками');

const description = document.createElement('p');
description.textContent =
  'Цей проєкт демонструє хешування файлів, локальні шрифти, роботу із зображеннями, стилі CSS та оптимізацію зовнішніх бібліотек.';

const image = document.createElement('img');
image.src = logo;
image.alt = 'Webpack Demo Logo';
image.classList.add('logo');

root.append(heading, description, image);

