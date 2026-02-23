import React, { useEffect, useState } from "react";

export default function Footer() {
  const fullText = "María & Aurora";
  const [text, setText] = useState("");
  const [showCursor, setShowCursor] = useState(true);

  useEffect(() => {
    let i = 0;

    // Escribe letra por letra
    const typing = setInterval(() => {
      i++;
      setText(fullText.slice(0, i));
      if (i >= fullText.length) clearInterval(typing);
    }, 90); // velocidad (ms)

    // Cursor parpadeando
    const blink = setInterval(() => setShowCursor((v) => !v), 450);

    return () => {
      clearInterval(typing);
      clearInterval(blink);
    };
  }, []);

  return (
    <footer className="bg-white border-t border-black/5">
      <div className="mx-auto max-w-6xl px-4 py-10">
        <div className="flex flex-col md:flex-row gap-6 items-start md:items-center justify-between">
          <div>
            {/* ✅ Typing real con JS */}
            <p className="font-semibold">
              <span>{text}</span>
              <span className="ml-1 text-black/60">
                {showCursor ? "|" : " "}
              </span>
            </p>

            <p className="text-sm text-black/60 mt-1">
              Maquillaje profesional a domicilio • Agenda por WhatsApp
            </p>
          </div>

          <div className="text-sm text-black/60">
            © {new Date().getFullYear()} María & Aurora. Todos los derechos
            reservados.
          </div>
        </div>
      </div>
    </footer>
  );
}