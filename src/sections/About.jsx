import { useRef } from "react";
import AnimatedHeaderSection from "./AnimatedHeaderSection";
import AnimatedTextLines from "../components/AnimatedTextLines";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";

const About = () => {
  const text = `Focado em criar projetos com Clean Architecture, eu contruo soluções
    em alta performace e escaláveis do protótip ate o lançamento`;
  const imgeRef = useRef();
  const aboutText = `Focado em construir aplicações rápidas e intuitivas. Minha obsessão é entregar a experiência completa, desde o React UI pixel-perfect até os backends serverless à prova de falhas.

Cada linha de código que escrevo é um compromisso: uma promessa de qualidade que o usuário final sente na ponta dos dedos.

Quando não estou entregando código:
⚡️ Abrindo o código do meu projeto mais recente (open source) — ou contribuindo no seu.

🎥 Estudando novas tendências — porque a meta é elevar o nível.

🧗 Praticando desenho — é bom pra clarear a mente.`;

  useGSAP(() => {
    gsap.to("#about", {
      scale: 0.95,
      scrollTrigger: {
        trigger: "#about",
        start: "bottom 80%",
        end: "bottom 20%",
        scrub: true,
        markers: false,
      },
      ease: "power1.inOut",
    });

    gsap.set(imgeRef.current, {
      clipPath: "polygon(0 100%, 100% 100%, 100% 100%, 0% 100%)",
    });
    gsap.to(imgeRef.current, {
      clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",
      duration: 2,
      ease: "power4.out",
      scrollTrigger: { trigger: imgeRef.current },
    });
  });
  return (
    <section id="Sobre" className="min-h-screen bg-black rounded-bl-4xl">
      <AnimatedHeaderSection
        subTitle={"Código com proposito, Construir em escala"}
        title={"Sobre"}
        text={text}
        textColor={"text-white"}
        withScrollTrigger={true}
      />
      <div
        className="flex flex-col items-center justify-between gap-16 px-10 pb-16 text-xl font-light
      tracking-widest lg:flex-row md:text-2xl lg:text-3xl text-white/60"
      >
        <img
          ref={imgeRef}
          src="images/man.png"
          alt="man"
          className="rounded-3xl"
        />
        <AnimatedTextLines text={aboutText} className={"w-full"} />
      </div>
    </section>
  );
};

export default About;
