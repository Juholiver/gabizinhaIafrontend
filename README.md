🎭 Gabizinha IA — VTuber Assistente com Voz, Emoção e IA

Uma assistente virtual estilo VTuber (Live2D) com personalidade própria, integração com IA local, reconhecimento de voz, síntese de fala (TTS) e animações em tempo real.

A Gabizinha é tipo aquela amiga inteligente… só que mora no seu localhost 😏

✨ Features
🎤 Wake Word
Ativação por voz: "Gabizinha"
🧠 IA local (Ollama)
Modelo: gemma3
Personalidade própria (low-key, descontraída)
🔊 Text-to-Speech (TTS)
Voz neural realista (edge-tts)
🎭 Avatar VTuber (Live2D)
Modelo animado com expressões
👄 Lip Sync automático
Sincronizado com áudio
⚡ Tempo real com Socket.IO
🧩 Arquitetura
Frontend (Next.js)  →  http://localhost:3001
        ↓
Socket.IO
        ↓
Backend (Node.js)   →  http://localhost:3000
        ↓
IA (Ollama) + TTS (Python)
📦 Repositórios
🔙 Backend

👉 https://github.com/Juholiver/gabizinhaiabackend

Node.js + Express + Socket.IO
Integração com Ollama
Geração de áudio (edge-tts)
🎨 Frontend

(Este repositório)

Next.js
Live2D + PixiJS
Reconhecimento de voz
🚀 Como rodar o projeto
1️⃣ Clonar os dois projetos
git clone https://github.com/Juholiver/gabizinhaiabackend
git clone https://github.com/SEU-USUARIO/frontend
2️⃣ Rodar o Backend (porta 3000)
cd gabizinhaiabackend
npm install
node server.js

Servidor:

http://localhost:3000
3️⃣ Rodar o Frontend (porta 3001)
cd frontend
npm install
npm run dev -- -p 3001

Acesse:

http://localhost:3001
🔌 Configuração importante

No frontend, o socket já está configurado para o backend:

const socket = io("http://localhost:3000");

✔️ Não precisa alterar nada — já está correto.

🧠 Fluxo da aplicação
Usuário diz: "Gabizinha ..."
Frontend captura áudio (SpeechRecognition)
Envia via Socket.IO → Backend
Backend:
Gera resposta com IA (Ollama)
Detecta emoção
Converte para áudio (TTS)
Frontend:
Reproduz áudio
Anima boca (lip sync)
Muda expressão
🔊 TTS (voz)
Gerado via Python:
pip install edge-tts
Voz usada:
pt-BR-FranciscaNeural
⚠️ Problemas comuns
🔇 Autoplay bloqueado

Clique no botão:

🔊 Ativar voz da Gabizinha
❌ Áudio não encontrado

Motivo:

Backend ainda gerando arquivo

Solução já aplicada:

?t=${Date.now()}
🐢 IA lenta

Se estiver lento:

Troque no backend:

model: "gemma3:2b"

Ou reduza:

max_tokens: 50
🔥 Melhorias futuras
🧠 Memória de conversa
🎭 Mais emoções
🎤 Streaming de voz em tempo real
🎮 Integração com OBS / Twitch
🌐 Deploy online
🧑‍💻 Autor

Junior Oliveira

⭐ Apoie o projeto

Se curtir a Gabizinha:

⭐ Dá uma estrela no repo
💡 Sugere ideias
🚀 Bora evoluir essa VTuber