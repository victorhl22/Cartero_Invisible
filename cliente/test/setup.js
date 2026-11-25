// tests/setup.js
// Este código se ejecuta ANTES de que se evalúe cualquier import en tus tests
import { jest } from '@jest/globals';
import '@testing-library/jest-dom';


document.body.innerHTML = `
    <div id="missatgeError" aria-live="polite"></div>
    <div id="contenidorCartes"></div>
    <table id="taulaCartes"></table>
`;
