import { readFileSync, existsSync } from "node:fs";
import { execFileSync } from "node:child_process";

const requiredFiles = [
  "index.html",
  "styles.css",
  "script.js",
  "assets/logo-monteavaro.png",
  "assets/wilson-boneco.png",
  ...Array.from({ length: 6 }, (_, index) => `assets/home-${index + 1}.webp`)
];

const failures = [];
const check = (condition, message) => {
  if (!condition) failures.push(message);
};

for (const file of requiredFiles) {
  check(existsSync(file), `Arquivo obrigatório ausente: ${file}`);
}

const html = readFileSync("index.html", "utf8");
const script = readFileSync("script.js", "utf8");

check((html.match(/class="home-slide/g) || []).length === 6, "A Home deve ter exatamente 6 slides.");
check(html.includes("Somos a terceira geração de mecânicos"), "Texto atualizado do Sobre não encontrado.");
check(html.includes("Segunda a quinta"), "Horário de segunda a quinta não encontrado.");
check(html.includes("13h30 às 16h"), "Horário reduzido de sexta-feira não encontrado.");
check(!html.includes("Sábado</span><strong>Sob consulta"), "Horário antigo de sábado ainda está presente.");
check(script.includes("window.setInterval(nextSlide, 15000)"), "Intervalo de 15 segundos do carrossel não encontrado.");

const ids = [...html.matchAll(/\bid="([^"]+)"/g)].map((match) => match[1]);
const duplicates = ids.filter((id, index) => ids.indexOf(id) !== index);
check(duplicates.length === 0, `IDs duplicados: ${[...new Set(duplicates)].join(", ")}`);

try {
  execFileSync(process.execPath, ["--check", "script.js"], { stdio: "pipe" });
} catch (error) {
  failures.push(`JavaScript inválido: ${error.stderr?.toString() || error.message}`);
}

if (failures.length) {
  console.error("Build de validação falhou:");
  failures.forEach((failure) => console.error(`- ${failure}`));
  process.exit(1);
}

console.log("Build de validação concluído: estrutura, conteúdo e JavaScript verificados.");
