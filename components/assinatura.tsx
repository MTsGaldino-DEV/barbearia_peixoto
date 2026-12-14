/*
  "Peixoto" escrito à mão na abertura. A caneta é uma máscara: traços grossos que seguem o miolo das letras da
  Yesteryear (esqueleto tirado da própria fonte, em viewBox 0 0 400 120 com o texto em x=200, y=90, 112px) e
  revelam a tinta por onde passam, da esquerda para a direita. O pingo do i vem por último, como na escrita.
  Trocou fonte, tamanho ou posição do texto: os traços precisam ser gerados de novo.
*/

const TRACOS = [
  "M102 4.8L104.8 12.3L106 18.8L105.8 21.3L102.8 26L99.5 36.8L91.3 50L90 49.8L81.5 53L80.3 54.5L67.3 73.8L62 85.8L61.5 89.5L62.3 92.5L63.3 93.5L67.5 95L68.8 94.8L70.5 94L74 90.5L80 81.5L89.8 61.8L92 49.3L84.8 56L85.3 56.3L90.8 50.3L89.3 50.3",
  "M81.5 53.3L79 56.5",
  "M76 60.5L74.3 63",
  "M72.8 65.3L70.5 68.8",
  "M71 93.8L74.5 89.5",
  "M93.3 47.3L94.3 45.5",
  "M95.3 44L96.8 41.5",
  "M97.8 40L99.8 36.3",
  "M104.8 23L105.8 21.5L107 22L116 19.5L124.8 14.3L132.3 11.8L137.8 13L139.5 14.8L141.3 20.8L141 24.5L138.3 31.5L134 37.8L128.8 43.5L122.3 49L114.5 53.8L107.5 52",
  "M128.8 43.3L132 40.3",
  "M136.5 34.5L138 32",
  "M139.8 15.3L137.8 13.3",
  "M122 16L116.5 19.3",
  "M171.8 65L171.8 67L166 80.5L164 78.8L159.5 79.8L152 85.5L144.5 89L137 90.3L133 89.8L130.8 85.3L129.8 80.5L132.8 71.8L136.8 65.8L142.5 60.8L145.8 60L149.3 60.3L150.5 61.5L151.8 66.3L150.8 68.8L146.5 73.3L138.8 78L135.8 78L137.3 76L137.5 76.5L135 78.3L131.5 76.3",
  "M140 77.5L142.3 76",
  "M143.8 75L149 71",
  "M142.5 61L137.8 64.5L134 69.5",
  "M153.3 84.8L159 80",
  "M166 80.8L166 85L168 88.5L173.5 87.3L184.8 78.5L191.3 71.8L196.3 64.8L201.8 62.3L204 65L206 77L202.5 80.5L198.5 82L187 91.3",
  "M202.8 80.5L206 77.3L206.8 78L208 85.5L210.8 89.3L218 88.3L226 82.3L229.5 81.3L233.5 81.3L234.5 76.3L238.8 68.3L245.8 61.5L249.3 60.5",
  "M247 61L240.3 66.5L237 71.3",
  "M233.8 81.3L235.5 87.3L236.8 88.8L242 88.5L245.3 87L250.8 81.8L253.3 78.3L253.8 74.8L255.3 72L255.3 66.5",
  "M253.3 78.5L256 81.3L261.5 80.8L267.8 78.8L268.8 78.8L271.5 81.5L273.3 81.3L274.8 73.5L280.5 57.3L281.3 52.8L278 49.5L273.5 49.5L270.3 50.8",
  "M281.5 52.5L282.8 51.5L284.3 47.5L286 46.3L287 41.3L290.5 34.8L299.8 26.3L291.5 33.5",
  "M286.3 46.5L289 49.3L297.8 49.3L303 47",
  "M279.5 60L278 64.3",
  "M273 81.8L274.8 87L275.8 88L277 88L282.3 86.5L288 82L292.3 80.8L295.8 81.3L297 76L300.5 69.3L306.8 62.5L310.3 60.5",
  "M308.5 61.5L303.5 65.5",
  "M296 81.3L298 87.8L299.5 89L305.5 88.3L308 86.8L313 82L313.3 80.8L315.5 78.5L316 75L317.5 72.3L317.5 66.3",
  "M315.3 78.5L313.5 80.3",
  "M284.5 85L281.8 86.8",
  "M249.3 83.5L243.3 88.3",
  "M206.3 74L209 71L213.3 69.8L224.8 60L226.5 60",
  "M223.5 61.3L213 70",
  "M209 71.3L206 74",
  "M192.5 69.8L190.3 72.5",
  "M181 81.8L176.3 85.5",
  "M315.8 78.8L318.3 81.3L322.5 81L327.5 79.3L332 76L326.5 79.8",
];
const PINGO_DO_I = "M181 44.8L181.8 43";

const INICIO = 0.3; // s
const ESCRITA = 2.4; // s, só o tempo da caneta encostada
const LEVANTA = 0.06; // s de caneta no ar depois de cada traço longo

const pontos = (d: string) => d.slice(1).split("L").map((p) => p.split(" ").map(Number));
const comprimento = (d: string) =>
  pontos(d).reduce((s, p, i, ps) => (i ? s + Math.hypot(p[0] - ps[i - 1][0], p[1] - ps[i - 1][1]) : 0), 0);
const minX = (d: string) => Math.min(...pontos(d).map((p) => p[0]));

// Da esquerda para a direita; o pingo do i fecha.
const ordem = [...[...TRACOS].sort((a, b) => minX(a) - minX(b)), PINGO_DO_I].map((d) => ({ d, len: comprimento(d) }));
const total = ordem.reduce((s, t) => s + t.len, 0);
let relogio = INICIO;
const tracos = ordem.map(({ d, len }) => {
  const dur = (len / total) * ESCRITA;
  const t = { d, delay: relogio, dur };
  relogio += dur + (len >= 15 ? LEVANTA : 0);
  return t;
});
/** Quando a caneta termina: a tinta inteira entra por cima para cobrir qualquer fresta da máscara. */
const FIM_DA_ASSINATURA = relogio;

export function Assinatura({ className = "" }: { className?: string }) {
  const texto = (
    <text x="200" y="90" textAnchor="middle" fontSize="112">
      Peixoto
    </text>
  );
  return (
    <svg aria-hidden="true" viewBox="0 0 400 120" className={`signature overflow-visible font-script ${className}`}>
      <defs>
        <mask id="tinta-peixoto" maskUnits="userSpaceOnUse" x="0" y="0" width="400" height="120">
          <g className="pena" fill="none" stroke="#fff" strokeWidth="16" strokeLinecap="round" strokeLinejoin="round">
            {tracos.map((t) => (
              <path
                key={t.d}
                d={t.d}
                pathLength={1}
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
