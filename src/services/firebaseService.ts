import app from '../../firebaseConfig';
import { getAI, getGenerativeModel, GoogleAIBackend } from 'firebase/ai';

// Initialize AI with GoogleAIBackend (Gemini)
const ai = getAI(app, { backend: new GoogleAIBackend() });

// Main generative model used across services
export const generativeModel = getGenerativeModel(ai, { model: 'gemini-2.5-flash' });
