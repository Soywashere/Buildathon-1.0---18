<<<<<<< HEAD
// Author: rauneetsingh1@gmail.com
=======
>>>>>>> a54d803110d3e451efddbeab0ea5505a2970431f
import {genkit} from 'genkit';
import {googleAI} from '@genkit-ai/google-genai';

export const ai = genkit({
  plugins: [googleAI()],
  model: 'googleai/gemini-2.5-flash',
});
