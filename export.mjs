#!/usr/bin/env node
// Career Ledger export — sin dependencias.
// Lee data/*.json y genera resume.json (estándar JSON Resume) + brag-doc.md.
// Uso: node export.mjs
import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const root = dirname(fileURLToPath(import.meta.url));
const read = (f) => JSON.parse(readFileSync(join(root, 'data', f), 'utf8'));

const profile = read('profile.json');
const skills = read('skills.json');
const achievements = read('achievements.json');
const evidence = read('evidence.json');
const goals = read('goals.json');
const steps = read('steps.json');
const log = read('log.json');

const evById = Object.fromEntries(evidence.map((e) => [e.id, e]));
const levelLabel = (n) => ({ 1: 'Learning', 2: 'Working', 3: 'Proficient', 4: 'Advanced', 5: 'Master' }[n] || 'Working');

// --- JSON Resume (https://jsonresume.org/spec) ---
const resume = {
  basics: profile.basics,
  work: profile.work,
  education: profile.education,
  skills: skills.map((s) => ({ name: s.name, level: levelLabel(s.level), keywords: [s.category] })),
  projects: profile.projects,
  languages: profile.languages,
};
writeFileSync(join(root, 'resume.json'), JSON.stringify(resume, null, 2) + '\n');

// --- Brag document (Markdown, compatible Obsidian) ---
const L = [];
L.push(`# Brag Document — ${profile.basics.name}`);
L.push('');
L.push(`> ${profile.basics.label}`);
L.push(`> Generado desde career-ledger/data · ${new Date().toISOString().slice(0, 10)}`);
L.push('');
L.push('## Logros con evidencia');
L.push('');
for (const a of achievements) {
  L.push(`### ${a.title} (${a.date})`);
  L.push(a.description);
  if (a.impact) L.push(`- **Impacto:** ${a.impact}`);
  if (a.skills?.length) L.push(`- **Skills:** ${a.skills.join(', ')}`);
  for (const id of a.evidence || []) {
    const e = evById[id];
    if (!e) continue;
    const link = e.url ? `[${e.label}](${e.url})` : e.label;
    L.push(`- **Evidencia** (${e.verification_level}): ${link}`);
  }
  L.push('');
}
L.push('## Skills (nivel actual → objetivo)');
L.push('');
L.push('| Skill | Categoría | Nivel | Objetivo |');
L.push('|---|---|---|---|');
for (const s of skills) L.push(`| ${s.name} | ${s.category} | ${s.level}/5 | ${s.target}/5 |`);
L.push('');
L.push('## Metas y progreso');
L.push('');
for (const g of goals) {
  const gs = steps.filter((s) => s.goal_id === g.id);
  const done = gs.filter((s) => s.status === 'done').length;
  L.push(`- **${g.title}** → ${g.target_role} (${done}/${gs.length} pasos, deadline ${g.deadline})`);
}
L.push('');
L.push('## Registro semanal');
L.push('');
L.push('| Semana | Horas | Aplicaciones | Entrevistas | Notas |');
L.push('|---|---|---|---|---|');
for (const l of log) L.push(`| ${l.week} | ${l.hours} | ${l.applications} | ${l.interviews} | ${l.notes || ''} |`);
L.push('');
writeFileSync(join(root, 'brag-doc.md'), L.join('\n'));

console.log('✓ resume.json (JSON Resume) y brag-doc.md generados desde data/');