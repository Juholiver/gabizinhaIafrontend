"use client";

import { useEffect, useState, useRef } from "react";
import io from "socket.io-client";
import Avatar from "./components/Avatar";
import "./globals.css";

const socket = io("http://localhost:3000");

export default function Home() {
  const [texto, setTexto] = useState("");
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [audioLiberado, setAudioLiberado] = useState(false);

  // 🔥 WAKE WORD + ESCUTA CONTÍNUA
  useEffect(() => {
    const SpeechRecognition =
      (window as any).SpeechRecognition ||
      (window as any).webkitSpeechRecognition;

    if (!SpeechRecognition) return;

    const recognition = new SpeechRecognition();
    recognition.lang = "pt-BR";
    recognition.continuous = true;
    recognition.interimResults = false;

    let isRunning = false;

    const start = () => {
      if (isRunning) return;
      try {
        recognition.start();
        isRunning = true;
      } catch {}
    };

    recognition.onend = () => {
      isRunning = false;
      setTimeout(start, 500);
    };

    recognition.onresult = (event: any) => {
      const transcript = event.results[event.results.length - 1][0].transcript.toLowerCase();
      if (transcript.includes("gabizinha")) {
        const comando = transcript.replace("gabizinha", "").trim();
        if (comando) enviar(comando);
      }
    };

    start();
  }, []);

    // 🎭 EXPRESSÕES
  function controlarAvatar(emocao: string) {
    const avatar = (window as any).avatar;
    if (!avatar) return;
    try {
      avatar.expression(emocao || "neutral");
    } catch {
      avatar.expression("neutral");
    }
  }

  // 🗣️ LIP SYNC SINCRONIZADO
  function lipSync(texto: string) {
    const avatar = (window as any).avatar;
    if (!avatar || !texto) return;

    let talking = true;
    const palavras = texto.split(" ").length;
    // Ajuste de tempo: ~250ms por palavra em português é uma média segura
    const duracaoEstimada = Math.min(3000, palavras * 80 + 300);

    const interval = setInterval(() => {
      if (!talking) {
        clearInterval(interval);
        avatar.internalModel?.coreModel?.setParameterValueById("ParamMouthOpenY", 0);
        return;
      }

      // Movimento aleatório para simular fala
      const value = Math.random() * 0.8; 
      avatar.internalModel?.coreModel?.setParameterValueById("ParamMouthOpenY", value);
    }, 80);

    setTimeout(() => {
      talking = false;
    }, duracaoEstimada);
  }

  // 🔥 ESCUTA SOCKET + REPRODUÇÃO DE ÁUDIO
  useEffect(() => {
  socket.on("resposta", ({ texto, emocao, audio }) => {
    setTexto(texto);

    // Pequeno delay de 300ms para garantir que o backend terminou de salvar o .mp3
    setTimeout(() => {
      const audioUrl = audio 
        ? `http://localhost:3000${audio}?t=${Date.now()}` 
        : `http://localhost:3000/audio/voice.mp3?t=${Date.now()}`;

      if (audioRef.current) {
        audioRef.current.pause();
      }

      const novoAudio = new Audio();
      
      // Evento de erro para diagnóstico
      novoAudio.onerror = () => {
        console.error("❌ O arquivo de áudio não foi encontrado ou está corrompido na URL:", audioUrl);
      };

      novoAudio.src = audioUrl;
      audioRef.current = novoAudio;

      novoAudio.onplay = () => {
        controlarAvatar(emocao);
        lipSync(texto);
      };

      novoAudio.play().catch(err => {
        console.warn("⚠️ Autoplay bloqueado ou arquivo inacessível.", err);
      });
    }, 300); // Aguarda 300ms antes de pedir o arquivo
  });

  return () => {
    socket.off("resposta");
  };
}, []);
  function enviar(msg: string) {
    socket.emit("perguntar", msg);
  }



  // 🪄 MOVIMENTO NATURAL (IDLE)
  useEffect(() => {
    const interval = setInterval(() => {
      const avatar = (window as any).avatar;
      if (!avatar) return;
      avatar.x += Math.sin(Date.now() / 800) * 0.1;
      avatar.y += Math.cos(Date.now() / 1000) * 0.1;
    }, 16);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="vtuber-container">
      <div className="avatar-wrapper">
        <Avatar />
      </div>

      <div className="chat-box">
        {texto || "Diga 'Gabizinha' e faça uma pergunta..."}
      </div>


      <div className="input-box">
        <input
          placeholder="Ou digite aqui..."
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              enviar(e.currentTarget.value);
              e.currentTarget.value = "";
            }
          }}
        />
      </div>
      {!audioLiberado && (
  <button
    onClick={() => {
      setAudioLiberado(true);
      new Audio().play().catch(() => {});
    }}
  >
    🔊 Ativar voz da Gabizinha
  </button>
)}
    </div>
  );
}