"use client";

import { useEffect, useRef } from "react";
import { io } from "socket.io-client";

export default function Avatar() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const modelRef = useRef<any>(null); // Usar ref em vez de window.avatar

  useEffect(() => {
    let app: any;

    const socket = io("http://localhost:3000");

    const init = async () => {
      const PIXI = await import("pixi.js");
      const { Live2DModel } = await import("pixi-live2d-display/cubism4");

      Live2DModel.registerTicker(PIXI.Ticker);

      app = new PIXI.Application({
        view: canvasRef.current!,
        resizeTo: window,
        backgroundAlpha: 0,
      });

      const model = await Live2DModel.from("/model/hibiki.model3.json");
      
      model.anchor.set(0.5);
      model.scale.set(window.innerWidth < 500 ? 0.35 : 0.5);
      model.x = window.innerWidth / 2;
      model.y = window.innerHeight * 0.9;

      app.stage.addChild(model);
      modelRef.current = model; // Salva a referência do modelo
    };

    init();

    socket.on("resposta", ({ texto, audio }) => {
      console.log("🤖 Texto:", texto);
      
      // O segredo está aqui: Adicionamos um timestamp para evitar cache do navegador
      // e garantir que ele pegue o arquivo novo
      const audioUrl = `${audio}?t=${Date.now()}`;
      
      if (modelRef.current) {
        // O método speak gerencia o áudio e o movimento da boca automaticamente
        modelRef.current.speak(audioUrl, {
          onFinish: () => {
            console.log("Terminou de falar");
            modelRef.current.motion("Idle");
          },
          onError: (err: any) => {
            console.error("Erro ao reproduzir áudio no Live2D:", err);
          }
        });
      }
    });

    return () => {
      socket.disconnect();
      if (app) app.destroy(true);
    };
  }, []);

  return (
    <canvas ref={canvasRef} style={{ width: "100vw", height: "100vh", display: "block" }} />
  );
}