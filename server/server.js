import express from 'express';
import { LlamaService } from './services/llama-service.js';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const app = express();
app.use(express.json());

// Configuración de archivos estáticos
app.use(express.static(path.join(__dirname, '../public')));

app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, '../public/index.html'));
});
app.get('/chat', (req, res) => {
    res.sendFile(path.join(__dirname, '../public/chat.html'));
});

// Ruta para sugerencias (API)
app.post('/api/suggest', async (req, res) => {
    // ... (tu implementación existente)
});
// Endpoint para generación de contenido
app.post('/api/generate', async (req, res) => {
    try {
        const { prompt } = req.body;
        
        if (!prompt) {
            return res.status(400).json({
                success: false,
                error: "El parámetro 'prompt' es requerido"
            });
        }

        const result = await LlamaService.generate(prompt);
        res.json(result);
        
    } catch (error) {
        res.status(500).json({
            success: false,
            error: "Error interno del servidor",
            details: error.message
        });
    }
});
// Endpoint para chat continuo
app.post('/api/chat', async (req, res) => {
    try {
        const { message, history = [] } = req.body;
        
        const fullPrompt = [
            ...history.map(h => `${h.role}: ${h.content}`),
            `Usuario: ${message}`,
            'Asistente:'
        ].join('\n');

        const result = await LlamaService.generate(fullPrompt);
        res.json(result);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Inicialización
LlamaService.initialize()
    .then(() => {
        app.listen(3000, () => {
            console.log('🚀 Servidor listo en http://localhost:3000');
            console.log('📝 Endpoints:');
            console.log('POST /api/generate - Generación de contenido');
            console.log('POST /api/chat - Chat con historial');
        });
    })
    .catch(err => {
        console.error('Fallo al iniciar:', err);
        process.exit(1);
    });