// ============================================================
// Pure-JS Downloadable PDF Generator (PDF 1.4, zero deps)
// + Print-Ready Visual Study Sheet (with embedded SVG & images)
// ============================================================

function sanitizePdfText(str = '') {
  return String(str)
    .replaceAll('→', '->')
    .replaceAll('←', '<-')
    .replaceAll('↑', '^')
    .replaceAll('↓', 'v')
    .replaceAll('≈', '~=')
    .replaceAll('≠', '!=')
    .replaceAll('≤', '<=')
    .replaceAll('≥', '>=')
    .replaceAll('×', 'x')
    .replaceAll('÷', '/')
    .replaceAll('·', '.')
    .replaceAll('•', '-')
    .replaceAll('—', '-')
    .replaceAll('–', '-')
    .replaceAll('“', '"')
    .replaceAll('”', '"')
    .replaceAll('’', "'")
    .replaceAll('‘', "'")
    .replaceAll('√', 'sqrt')
    .replaceAll('ᵀ', '^T')
    .replaceAll('²', '^2')
    .replaceAll('³', '^3')
    .replaceAll('λ', 'lambda')
    .replaceAll('θ', 'theta')
    .replaceAll('α', 'alpha')
    .replaceAll('∇', 'grad ')
    .replaceAll('σ', 'sigma')
    .replaceAll('π', 'pi')
    .replaceAll('μ', 'mu')
    .replaceAll('Δ', 'delta')
    .replaceAll('₀', '0').replaceAll('₁', '1').replaceAll('₂', '2').replaceAll('ₖ', 'k')
    .replace(/<[^>]+>/g, '')
    .replace(/[^\x20-\x7E]/g, ' ')
    .replace(/\\/g, '\\\\')
    .replace(/\(/g, '\\(')
    .replace(/\)/g, '\\)');
}

function wrapText(raw, maxChars = 84) {
  const clean = String(raw || '').replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
  if (!clean) return [];
  const words = clean.split(' ');
  const lines = [];
  let line = '';
  for (const w of words) {
    if ((line + ' ' + w).trim().length > maxChars) {
      if (line) lines.push(line);
      line = w.length > maxChars ? w.slice(0, maxChars) : w;
    } else {
      line = (line ? line + ' ' : '') + w;
    }
  }
  if (line) lines.push(line);
  return lines;
}

function buildPdfBlob(pagesContent) {
  // Minimal valid PDF 1.4 with built-in Helvetica & Helvetica-Bold (WinAnsi)
  const objects = [];
  const addObj = (body) => {
    objects.push(body);
    return objects.length;
  };

  const fontRegular = addObj('<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>');
  const fontBold = addObj('<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>');
  const fontMono = addObj('<< /Type /Font /Subtype /Type1 /BaseFont /Courier >>');

  const pageIds = [];
  const pagesPlaceholderIdx = objects.length;
  addObj(''); // placeholder for /Pages

  for (const streamStr of pagesContent) {
    const contentId = addObj(`<< /Length ${streamStr.length} >>\nstream\n${streamStr}\nendstream`);
    const pageId = addObj(
      `<< /Type /Page /Parent ${pagesPlaceholderIdx + 1} 0 R /MediaBox [0 0 612 792] ` +
      `/Resources << /Font << /F1 ${fontRegular} 0 R /F2 ${fontBold} 0 R /F3 ${fontMono} 0 R >> >> ` +
      `/Contents ${contentId} 0 R >>`
    );
    pageIds.push(pageId);
  }

  objects[pagesPlaceholderIdx] = `<< /Type /Pages /Kids [${pageIds.map((id) => `${id} 0 R`).join(' ')}] /Count ${pageIds.length} >>`;
  const catalogId = addObj(`<< /Type /Catalog /Pages ${pagesPlaceholderIdx + 1} 0 R >>`);

  let pdf = '%PDF-1.4\n';
  const offsets = [0];
  for (let i = 0; i < objects.length; i++) {
    offsets.push(pdf.length);
    pdf += `${i + 1} 0 obj\n${objects[i]}\nendobj\n`;
  }
  const xrefOffset = pdf.length;
  pdf += `xref\n0 ${objects.length + 1}\n0000000000 65535 f \n`;
  for (let i = 1; i <= objects.length; i++) {
    pdf += String(offsets[i]).padStart(10, '0') + ' 00000 n \n';
  }
  pdf += `trailer\n<< /Size ${objects.length + 1} /Root ${catalogId} 0 R >>\nstartxref\n${xrefOffset}\n%%EOF`;

  return new Blob([pdf], { type: 'application/pdf' });
}

export function downloadCardPdf(card, topic) {
  const pages = [];
  let cmds = [];
  let y = 740;
  const left = 48;

  const newPage = () => {
    if (cmds.length) pages.push(cmds.join('\n'));
    cmds = [];
    // Subtle header rule on continuation pages
    cmds.push(`0.85 0.85 0.88 RG 0.7 w ${left} 762 m 564 762 l S`);
    cmds.push(`BT /F1 8 Tf 0.45 0.45 0.5 rg ${left} 768 Td (${sanitizePdfText(`InstaStudy  |  ${card.code}  -  ${card.title}`)}) Tj ET`);
    y = 740;
  };

  const ensureSpace = (needed) => {
    if (y - needed < 56) newPage();
  };

  const drawText = (text, font = 'F1', size = 10, color = '0.16 0.16 0.18', leading = 14, maxChars = 86, indent = 0) => {
    const lines = wrapText(text, maxChars);
    for (const line of lines) {
      ensureSpace(leading);
      cmds.push(`BT /${font} ${size} Tf ${color} rg ${left + indent} ${y} Td (${sanitizePdfText(line)}) Tj ET`);
      y -= leading;
    }
  };

  // Page 1 header banner
  cmds.push('0.08 0.08 0.14 rg 40 698 532 62 re f');
  cmds.push(`BT /F2 9 Tf 0.72 0.72 0.86 rg 56 742 Td (${sanitizePdfText(`${topic.name.toUpperCase()}  |  ${card.unitLabel}  |  ${card.difficulty}  |  ${card.code}`)}) Tj ET`);
  cmds.push(`BT /F2 17 Tf 1 1 1 rg 56 717 Td (${sanitizePdfText(card.title)}) Tj ET`);
  y = 672;

  drawText(card.summary, 'F1', 10.5, '0.2 0.2 0.24', 15, 84);
  y -= 8;

  if (card.objectives?.length) {
    drawText('LEARNING OBJECTIVES', 'F2', 8.5, '0.35 0.25 0.65', 13);
    for (const o of card.objectives) {
      drawText(`- ${o}`, 'F1', 9.5, '0.22 0.22 0.26', 13.5, 84, 8);
    }
    y -= 8;
  }

  for (const s of card.slides) {
    if (s.type === 'cover') continue;
    ensureSpace(58);
    cmds.push(`0.88 0.86 0.82 RG 0.6 w ${left} ${y + 6} m 564 ${y + 6} l S`);
    y -= 8;
    const tag = (s.kicker || s.type).toUpperCase();
    drawText(tag, 'F2', 8, '0.4 0.3 0.7', 12);
    if (s.title) drawText(s.title, 'F2', 12, '0.1 0.1 0.12', 16, 66);

    if (s.paragraphs?.length) {
      for (const p of s.paragraphs) drawText(p, 'F1', 9.5, '0.2 0.2 0.23', 13.4, 86);
      y -= 2;
    }
    if (s.analogy) {
      drawText(`Analogy: ${s.analogy}`, 'F2', 9.2, '0.28 0.22 0.55', 13, 84, 8);
      y -= 2;
    }
    if (s.remember) {
      drawText(`Core idea: ${s.remember}`, 'F2', 9.2, '0.12 0.36 0.24', 12.8, 84, 4);
    }
    if (s.body) drawText(s.body, 'F1', 9.6, '0.2 0.2 0.23', 13.5, 86);
    if (s.intro) drawText(s.intro, 'F1', 9.6, '0.2 0.2 0.23', 13.5, 86);

    if (s.compare) {
      drawText(`${s.compare.beforeLabel}: ${s.compare.beforeText}`, 'F1', 9.4, '0.3 0.3 0.34', 13, 84, 8);
      y -= 3;
      drawText(`${s.compare.afterLabel}: ${s.compare.afterText}`, 'F2', 9.4, '0.12 0.12 0.16', 13, 82, 8);
    }

    if (s.bullets?.length) {
      for (const b of s.bullets) drawText(`- ${b}`, 'F1', 9.4, '0.2 0.2 0.24', 13, 84, 8);
    }

    if (s.fallback) {
      y -= 2;
      drawText(s.fallback, 'F3', 9.5, '0.12 0.12 0.16', 13.5, 74, 10);
      y -= 2;
    }

    if (s.terms?.length) {
      for (const t of s.terms) drawText(`${t.symbol}: ${t.meaning}`, 'F1', 9.2, '0.22 0.22 0.26', 12.5, 84, 10);
    }

    if (s.code) {
      y -= 2;
      for (const line of String(s.code).split('\n')) {
        ensureSpace(12);
        cmds.push(`BT /F3 8 Tf 0.15 0.22 0.32 rg ${left + 10} ${y} Td (${sanitizePdfText(line.slice(0, 82))}) Tj ET`);
        y -= 11;
      }
      y -= 4;
    }

    if (s.problem) {
      drawText(`Problem: ${s.problem}`, 'F2', 9.4, '0.16 0.16 0.2', 13, 84, 6);
    }

    if (s.steps?.length) {
      s.steps.forEach((st, i) => {
        drawText(`${i + 1}. ${st.label}: ${st.detail}`, 'F1', 9.2, '0.22 0.22 0.25', 12.8, 84, 10);
      });
    }

    if (s.answer) drawText(`Answer: ${s.answer}`, 'F3', 9, '0.06 0.42 0.3', 13, 76, 10);

    if (s.rows?.length) {
      drawText((s.columns || []).join('  |  '), 'F2', 8.8, '0.15 0.15 0.18', 12.5, 84, 6);
      for (const row of s.rows) {
        drawText(row.cells.join('  |  '), 'F1', 8.8, '0.25 0.25 0.28', 12, 84, 6);
      }
    }

    if (s.items?.length) {
      for (const it of s.items) {
        drawText(`! ${it.title}: ${it.detail}`, 'F1', 9.2, '0.55 0.12 0.12', 12.8, 84, 8);
      }
    }

    if (s.caption) {
      drawText(s.caption, 'F1', 8.8, '0.4 0.4 0.44', 12, 86, 4);
    }

    if (s.type === 'quiz') {
      drawText(`Q: ${s.question}`, 'F2', 9.5, '0.12 0.12 0.16', 13, 84);
      const letters = ['A', 'B', 'C', 'D'];
      (s.options || []).forEach((opt, oi) => {
        drawText(`${letters[oi]}) ${opt}`, 'F1', 9.2, '0.24 0.24 0.28', 12.5, 82, 10);
      });
      drawText(`Answer: ${letters[s.correctIndex]}) ${s.explanation}`, 'F1', 8.8, '0.08 0.42 0.28', 12.2, 84, 10);
    }

    y -= 6;
  }

  if (cmds.length) pages.push(cmds.join('\n'));

  const blob = buildPdfBlob(pages);
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `${card.code}-${card.title.toLowerCase().replace(/[^a-z0-9]+/g, '-')}.pdf`;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1500);
}

export function openPrintableStudySheet(card, topic, diagramBuilders) {
  const win = window.open('', '_blank', 'width=900,height=960');
  if (!win) {
    // fallback directly to raw PDF file download if popup blocked
    downloadCardPdf(card, topic);
    return;
  }
  const sections = card.slides.map((s) => {
    if (s.type === 'cover') return '';
    let body = '';
    if (s.paragraphs?.length) body += s.paragraphs.map((p) => `<p>${p}</p>`).join('');
    if (s.analogy) body += `<div class="compare"><div class="after" style="grid-column:1/-1;"><strong>Analogy / Mental Model:</strong> ${s.analogy}</div></div>`;
    if (s.remember) body += `<p class="ans"><strong>Core idea:</strong> ${s.remember}</p>`;
    if (s.body) body += `<p>${s.body}</p>`;
    if (s.intro) body += `<p>${s.intro}</p>`;
    if (s.src) body += `<figure><img src="${new URL(s.src, location.href).href}" style="max-width:100%;max-height:300px;border-radius:8px;border:1px solid #ddd;"/>${s.caption ? `<figcaption>${s.caption}</figcaption>` : ''}</figure>`;
    if (s.diagramId && diagramBuilders[s.diagramId]) {
      body += `<figure style="background:#faf8f4;padding:12px;border:1px solid #e5dfd3;border-radius:8px;">${diagramBuilders[s.diagramId]()}${s.caption ? `<figcaption>${s.caption}</figcaption>` : ''}</figure>`;
    }
    if (s.compare) body += `<div class="compare"><div><strong>${s.compare.beforeLabel}</strong><br>${s.compare.beforeText}</div><div class="after"><strong>${s.compare.afterLabel}</strong><br>${s.compare.afterText}</div></div>`;
    if (s.code) body += `<pre>${s.code.replace(/</g, '&lt;')}</pre>`;
    if (s.fallback) body += `<div class="eq">${s.fallback}</div>`;
    if (s.terms?.length) body += `<ul>${s.terms.map((t) => `<li><code>${t.symbol}</code> — ${t.meaning}</li>`).join('')}</ul>`;
    if (s.problem) body += `<p><strong>Problem:</strong> ${s.problem}</p>`;
    if (s.steps?.length) body += `<ol>${s.steps.map((st) => `<li><strong>${st.label}:</strong> ${st.detail}</li>`).join('')}</ol>`;
    if (s.answer) body += `<p class="ans"><strong>Answer:</strong> ${s.answer}</p>`;
    if (s.rows?.length) body += `<table><thead><tr>${s.columns.map((c) => `<th>${c}</th>`).join('')}</tr></thead><tbody>${s.rows.map((r) => `<tr>${r.cells.map((c) => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
    if (s.items?.length) body += `<div class="pit">${s.items.map((i) => `<p><strong>⚠ ${i.title}:</strong> ${i.detail}</p>`).join('')}</div>`;
    if (s.bullets?.length) body += `<ul>${s.bullets.map((b) => `<li>${b}</li>`).join('')}</ul>`;
    if (s.type === 'quiz') body += `<p><strong>Q:</strong> ${s.question}</p><ol type="A">${s.options.map((o) => `<li>${o}</li>`).join('')}</ol><p class="ans"><strong>Answer (${['A','B','C','D'][s.correctIndex]}):</strong> ${s.explanation}</p>`;
    return `<section><div class="kicker">${(s.kicker || s.type).toUpperCase()}</div><h2>${s.title || ''}</h2>${body}</section>`;
  }).join('');

  win.document.write(`<!DOCTYPE html><html><head><title>${card.code} — ${card.title}</title>
    <style>
      body{font-family:system-ui,-apple-system,sans-serif;max-width:780px;margin:0 auto;padding:32px;color:#1b1a17;line-height:1.5;}
      header{background:${topic.gradient};color:#fff;padding:24px 28px;border-radius:14px;margin-bottom:24px;}
      header small{opacity:.8;letter-spacing:.06em;text-transform:uppercase;font-family:monospace;}
      header h1{font-family:Georgia,serif;margin:8px 0 6px;font-size:28px;}
      section{border-bottom:1px solid #e5dfd3;padding:16px 0;page-break-inside:avoid;}
      .kicker{font-size:11px;font-family:monospace;font-weight:700;color:${topic.accent};letter-spacing:.08em;}
      h2{font-family:Georgia,serif;font-size:20px;margin:4px 0 10px;}
      .compare{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin:8px 0;}
      .compare div{background:#f5f2eb;padding:12px;border-radius:8px;border-left:3px solid #999;}
      .compare .after{border-left-color:${topic.accent};}
      pre{background:#11131a;color:#e5e7eb;padding:12px;border-radius:8px;overflow:auto;font-size:12px;}
      .eq{background:#faf8f4;border:1px solid #ddd;border-left:3px solid ${topic.accent};padding:12px;font-family:monospace;text-align:center;font-size:14px;}
      table{width:100%;border-collapse:collapse;font-size:13px;margin:8px 0;}
      th,td{border:1px solid #ddd;padding:7px 9px;text-align:left;} th{background:#f2eee6;}
      .pit{background:#fef2f2;border-left:3px solid #dc2626;padding:10px 14px;border-radius:6px;}
      .ans{background:#ecfdf5;border:1px solid #a7f3d0;padding:8px 12px;border-radius:6px;}
      figcaption{font-size:12px;color:#5f5b52;margin-top:6px;text-align:center;}
      @media print{body{padding:0;} button{display:none;}}
    </style></head><body>
    <header><small>${topic.name} · ${card.unitLabel} · ${card.code} · ${card.difficulty}</small><h1>${card.title}</h1><p style="margin:0;opacity:.9;">${card.summary}</p></header>
    ${sections}
    <p style="text-align:center;color:#777;font-size:12px;margin-top:24px;">Generated by InstaStudy · Save via Print → Save as PDF</p>
    <script>window.onload=()=>setTimeout(()=>window.print(),350);</script></body></html>`);
  win.document.close();
}
