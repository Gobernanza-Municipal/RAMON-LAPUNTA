import { AUTHOR_SIGNATURE } from '@ramon-lapunta/shared';
import { app } from './app.js';
import { ENV } from './core/config/env.js';

app.listen(ENV.PORT, () => {
  console.log(`🏛️ Sistema Desarrollado por ${AUTHOR_SIGNATURE} | GitHub: ROMA147258`);
  console.log(`🌊 Portal Ramón Garay León — La Punta API escuchando en http://localhost:${ENV.PORT}`);
});
