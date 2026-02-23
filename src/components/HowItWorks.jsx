import React from "react";

function Step({ n, title, desc }) {
  return (
    <div className="flex gap-4">
      <div className="h-10 w-10 rounded-2xl bg-black text-white grid place-items-center font-semibold">
        {n}
      </div>
      <div>
        <p className="font-semibold">{title}</p>
        <p className="text-sm text-black/60 mt-1">{desc}</p>
      </div>
    </div>
  );
}

export default function HowItWorks() {
  return (
    <section id="como" className="bg-[#faf7f5]">
      <div className="mx-auto max-w-6xl px-4 py-14 grid lg:grid-cols-2 gap-10 items-center">
        <div>
          <p className="text-sm text-black/60">¿Cómo funciona?</p>
          <h2 className="mt-2 text-3xl font-semibold tracking-tight">
            Maquillaje a domicilio en 3 pasos
          </h2>

          <div className="mt-8 space-y-6">
            <Step
              n="1"
              title="Selecciona tu ciudad"
              desc="Te mostramos disponibilidad y servicios en tu zona."
            />
            <Step
              n="2"
              title="Elige el servicio y agenda"
              desc="Indica dirección, fecha y hora. Confirmamos detalles contigo."
            />
            <Step
              n="3"
              title="Listo: llegamos con todo"
              desc="Kit profesional, higiene y acabado pensado para cámara y duración."
            />
          </div>

          
        </div>

        
      </div>
    </section>
  );
}