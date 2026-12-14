/*
  "Peixoto" escrito à mão na abertura. A caneta é uma máscara: traços grossos que seguem o miolo das letras da
  Mrs Saint Delafield (texto em x=184, y=94, 124px) e revelam a tinta por onde passam.
  Cada traço é uma descida da caneta, na ordem e no sentido de quem escreve: P (haste e barriga), e-i-x de uma
  vez, o corte do x, o-t-o até o rabisco final, depois o corte do t e o pingo do i. Onde a caneta volta por cima
  da tinta (alto do t, fecho dos "o"), o traço é cortado e a volta conta como caneta no ar, mais rápida.
  Trocou fonte, tamanho ou posição do texto: os pontos precisam ser refeitos.
*/

// Pontos medidos numa renderização 6x da fonte (mais fácil de refazer); viraram viewBox logo abaixo.
const PONTOS: number[][] = [
  // P: gancho, laço do alto, haste descendo, laço de baixo e volta
  [412, 335, 405, 295, 370, 250, 300, 210, 250, 175, 240, 145, 260, 112, 360, 93, 470, 108, 535, 148, 555, 200,
   535, 280, 495, 355, 440, 440, 360, 555, 290, 632, 232, 678, 205, 674, 212, 648, 260, 575, 330, 490, 420, 390,
   500, 300, 545, 262],
  // P: barriga
  [548, 250, 600, 205, 680, 145, 750, 112, 810, 105, 838, 125, 825, 180, 780, 245, 720, 305, 660, 348, 605, 360,
   575, 342, 558, 310],
  // e-i e primeira perna do x
  [545, 590, 600, 550, 640, 510, 657, 475, 640, 470, 600, 500, 555, 560, 530, 600, 535, 630, 565, 638, 620, 620,
   690, 575, 760, 520, 793, 493, 770, 530, 720, 590, 708, 625, 720, 638, 750, 627, 820, 575, 895, 515, 900, 493,
   928, 482, 928, 500, 915, 545, 900, 600, 902, 630, 925, 635, 970, 605, 1020, 565, 1060, 530],
  // outra perna do x
  [1035, 473, 980, 510, 915, 555, 860, 600, 820, 635],
  // o
  [1060, 530, 1095, 515, 1060, 553, 1030, 595, 1022, 622, 1045, 635, 1085, 618, 1130, 575, 1155, 520, 1155, 470,
   1130, 440, 1095, 437, 1063, 462, 1062, 505, 1085, 550, 1120, 582, 1165, 578, 1210, 555, 1245, 528],
  // haste do t subindo
  [1245, 528, 1320, 440, 1385, 368, 1418, 330],
  // pé do t e o último o
  [1240, 535, 1215, 590, 1210, 628, 1225, 640, 1250, 628, 1310, 585, 1365, 545, 1410, 512, 1365, 555, 1330, 600,
   1325, 625, 1345, 638, 1380, 625, 1430, 580, 1465, 525, 1472, 475, 1450, 440, 1412, 435, 1378, 460, 1375, 505,
   1395, 550, 1430, 580, 1470, 582, 1520, 562, 1565, 530],
  // corte do t
  [1255, 345, 1215, 345, 1270, 333, 1350, 318, 1450, 308, 1550, 305, 1672, 310],
  // pingo do i
  [845, 420, 815, 455],
];
const TRACOS = PONTOS.map((p) => p.map((v, i) => Math.round((v / 6 + (i % 2 ? -12 : 44)) * 10) / 10));

const INICIO = 0.3; // s
const VELOCIDADE = 480; // unidades do viewBox por segundo, caneta no papel
const NO_AR = 2; // caneta no ar anda esse tanto mais rápido
const LEVANTA = 0.05; // s mínimos de cada levantada

const comprimento = (p: number[]) => {
  let s = 0;
  for (let i = 2; i < p.length; i += 2) s += Math.hypot(p[i] - p[i - 2], p[i + 1] - p[i - 1]);
  return s;
};

let relogio = INICIO;
const tracos = TRACOS.map((p, i) => {
  if (i) {
    const a = TRACOS[i - 1];
    relogio += LEVANTA + Math.hypot(p[0] - a[a.length - 2], p[1] - a[a.length - 1]) / (VELOCIDADE * NO_AR);
  }
  const dur = Math.max(comprimento(p) / VELOCIDADE, 0.08);
  // O P e a barra do t são mais largos que o resto: caneta maior neles.
  const t = { d: "M" + p.join(" "), delay: relogio, dur, largura: i < 2 || i === PONTOS.length - 2 ? 10 : 8 };
  relogio += dur;
  return t;
});
/** Quando a caneta termina: a tinta inteira entra por cima para cobrir qualquer fresta da máscara. */
const FIM_DA_ASSINATURA = relogio;

export function Assinatura({ className = "" }: { className?: string }) {
  const texto = (
    <text x="184" y="94" textAnchor="middle" fontSize="124">
      Peixoto
    </text>
  );
  return (
    <svg aria-hidden="true" viewBox="40 0 320 112" className={`signature overflow-visible font-script ${className}`}>
      <defs>
        <mask id="tinta-peixoto" maskUnits="userSpaceOnUse" x="0" y="0" width="400" height="120">
          <g className="pena" fill="none" stroke="#fff" strokeLinecap="round" strokeLinejoin="round">
            {tracos.map((t) => (
              <path
                key={t.d}
                d={t.d}
                pathLength={1}
                strokeWidth={t.largura}
                style={{ animationDelay: `${t.delay.toFixed(2)}s`, animationDuration: `${t.dur.toFixed(2)}s` }}
              />
            ))}
          </g>
        </mask>
      </defs>
      <g mask="url(#tinta-peixoto)">{texto}</g>
      <g className="tinta-final" style={{ animationDelay: `${FIM_DA_ASSINATURA.toFixed(2)}s` }}>
        {texto}
      </g>
    </svg>
  );
}
