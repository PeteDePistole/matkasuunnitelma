// Matka-apurin kielimalli ajetaan omassa säikeessään, jottei sovellus jähmety vastauksen aikana.
// WebLLM (avoin lähdekoodi, Apache-2.0) ajaa mallia laitteen näytönohjaimella WebGPU:lla.
import { WebWorkerMLCEngineHandler } from 'https://esm.run/@mlc-ai/web-llm@0.2.89';

const handler = new WebWorkerMLCEngineHandler();
self.onmessage = (msg) => handler.onmessage(msg);
