import { GAME_CONFIG } from './config.js';

function boot() {
  const arena = document.querySelector('#arena');
  if (!arena) throw new Error('Elemento principal da arena não encontrado.');

  arena.dataset.game = GAME_CONFIG.id;
  document.documentElement.dataset.ready = 'true';
}

boot();
