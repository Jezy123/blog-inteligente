import { fileURLToPath } from 'url';
import path from 'path';
import { getLlama, LlamaChatSession } from 'node-llama-cpp';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const MODEL_PATH = path.join(__dirname, '../../models', 'Phi-3.5-mini-instruct.Q4_K_M.gguf');

export class LlamaService {
    static llama = null;
    static model = null;
    static context = null;
    static session = null;

    static async initialize() {
        try {
            this.llama = await getLlama({ logLevel: 'info' });

            this.model = await this.llama.loadModel({
                modelPath: MODEL_PATH,
                gpuLayers: 0, // Cambiar a >0 si usas GPU
            });

            this.context = await this.model.createContext({
                contextSize: 2048,
                batchSize: 512,
            });

            this.session = new LlamaChatSession({
                contextSequence: this.context.getSequence(),
                systemPrompt: "Eres un motivador profesional. Responde en español de manera clara y profesional.",
            });

            console.log('✅ Modelo y sesión de chat inicializados');
        } catch (err) {
            console.error('❌ Error al inicializar Llama:', err);
            throw err;
        }
    }

static async generate(userInput) {
    try {
        if (!this.session) await this.initialize();

        const prompt = `Eres un motivador profesional. Responde en español de manera sencilla.-> ${userInput}`

        console.log('📥 Prompt:', prompt);

        const response = await this.session.prompt(prompt, {
            maxTokens: 256,
            temperature: 0.7,
        });

        console.log('📥 Raw response:', JSON.stringify(response));

        const text = typeof response === 'string' ? response : (response.text || '');

        return {
            success: true,
            text: text.trim(),
        };
    } catch (error) {
        console.error('❌ Error en generación:', error);
        return { success: false, error: 'Error al generar respuesta' };
    }
}

}
