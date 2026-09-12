import fs from 'fs';

const path = 'h:/Craftsman/frontend/src/sections/Atelier.jsx';
let content = fs.readFileSync(path, 'utf8');

const optBtnFn = `const optBtnClass = (isActive) => \`p-3 rounded-lg text-[0.85rem] font-semibold cursor-pointer transition-all duration-300 \${isActive ? 'bg-[#0d0e12] text-accent shadow-[inset_4px_4px_8px_#08090a,inset_-4px_-4px_8px_#1c1f26] border border-accent/20' : 'bg-[#121418] border border-transparent text-text-secondary shadow-[4px_4px_8px_#08090a,-4px_-4px_8px_#1c1f26] hover:-translate-y-0.5 hover:text-text-primary'}\`;
  const gripBtnClass = (isActive) => \`w-9 h-9 rounded-full cursor-pointer border-2 transition-all duration-200 \${isActive ? 'scale-110 -translate-y-0.5 shadow-[0_0_0_2px_var(--color-accent),4px_4px_8px_#08090a] border-transparent' : 'border-transparent shadow-[2px_2px_5px_#08090a,-2px_-2px_5px_#1c1f26] hover:scale-110 hover:-translate-y-0.5 hover:shadow-[0_0_0_2px_var(--color-accent),4px_4px_8px_#08090a]'}\`;`;

content = content.replace(/const Atelier = .*? => \{/, (match) => match + '\n  ' + optBtnFn);

content = content.replace(/<style>\{[\s\S]*?\}<\/style>/, '');

content = content.replace(/className="config-group"/g, 'className="mb-6"');
content = content.replace(/<div className="config-label">([\s\S]*?)<\/div>/g, (m, inner) => {
  let res = inner.replace(/<span>/g, '<span className="text-accent float-right font-bold">');
  return `<div className="font-heading text-[0.9rem] mb-3 uppercase text-text-primary tracking-[0.05em]">${res}</div>`;
});

content = content.replace(/className="options-row"/g, 'className="grid grid-cols-[repeat(auto-fit,minmax(100px,1fr))] gap-2.5"');
content = content.replace(/className="grip-circles"/g, 'className="flex gap-3"');

content = content.replace(/className=\{\`atelier-opt-btn \$\{([^}]+) \? 'active' : ''\}\`\}/g, 'className={optBtnClass($1)}');
content = content.replace(/className=\{\`grip-circle-btn \$\{([^}]+) \? 'active' : ''\}\`\}/g, 'className={gripBtnClass($1)}');

fs.writeFileSync(path, content, 'utf8');
console.log("Migration complete.");
