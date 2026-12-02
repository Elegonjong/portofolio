function escapePdfText(text) {
  return String(text || '')
    .replace(/\\/g, '\\\\')
    .replace(/\(/g, '\\(')
    .replace(/\)/g, '\\)');
}

function wrapText(text, maxChars = 74) {
  const words = String(text || '').split(/\s+/);
  const lines = [];
  let current = '';

  for (const word of words) {
    if (!current) {
      current = word;
    } else if (`${current} ${word}`.length <= maxChars) {
      current = `${current} ${word}`;
    } else {
      lines.push(current);
      current = word;
    }
  }
  if (current) lines.push(current);
  return lines;
}

function resolveText(value, language = 'id') {
  if (value == null) return '';
  if (typeof value === 'object' && ('id' in value || 'en' in value)) {
    return value[language] ?? value.id ?? '';
  }
  return String(value);
}

function createCertificatePdfBlob(cert, language = 'id') {
  const descLines = wrapText(resolveText(cert.description, language), 72);
  const entries = [
    { text: 'CERTIFICATE RECORD', size: 11, bold: true, y: 730 },
    { text: resolveText(cert.title, language), size: 18, bold: true, y: 700 },
    { text: `Issued by: ${resolveText(cert.issuer, language)}`, size: 12, bold: false, y: 672 },
    { text: `Recipient: Faisal Ramadhan`, size: 11, bold: false, y: 646 },
    { text: `Year: ${cert.date}   |   Credential ID: ${cert.credentialId}`, size: 10, bold: false, y: 626 },
    { text: 'Summary:', size: 11, bold: true, y: 590 }
  ];

  let currentY = 570;
  for (const line of descLines) {
    entries.push({ text: line, size: 10.5, bold: false, y: currentY });
    currentY -= 16;
  }

  if (cert.skills?.length) {
    entries.push({
      text: `Topics: ${cert.skills.join(', ')}`,
      size: 10,
      bold: true,
      y: currentY - 12
    });
  }

  const streamParts = [
    '0.15 0.39 0.92 RG',
    '2 w',
    '42 42 528 708 re S',
    '0.85 0.89 0.96 RG',
    '0.75 w',
    '54 610 m 558 610 l S'
  ];

  for (const item of entries) {
    const fontKey = item.bold ? '/F2' : '/F1';
    streamParts.push(
      `BT ${fontKey} ${item.size} Tf 0.06 0.09 0.16 rg 60 ${item.y} Td (${escapePdfText(item.text)}) Tj ET`
    );
  }

  const streamContent = streamParts.join('\n');
  const objects = [
    '1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n',
    '2 0 obj\n<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj\n',
    '3 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Contents 4 0 R /Resources << /Font << /F1 5 0 R /F2 6 0 R >> >> >>\nendobj\n',
    `4 0 obj\n<< /Length ${streamContent.length} >>\nstream\n${streamContent}\nendstream\nendobj\n`,
    '5 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>\nendobj\n',
    '6 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>\nendobj\n'
  ];

  let pdf = '%PDF-1.4\n';
  const offsets = [0];
  for (const obj of objects) {
    offsets.push(pdf.length);
    pdf += obj;
  }
  const xrefStart = pdf.length;
  pdf += `xref\n0 ${objects.length + 1}\n`;
  pdf += '0000000000 65535 f \n';
  for (let i = 1; i < offsets.length; i += 1) {
    pdf += `${String(offsets[i]).padStart(10, '0')} 00000 n \n`;
  }
  pdf += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefStart}\n%%EOF`;

  return new Blob([pdf], { type: 'application/pdf' });
}

function triggerBlobDownload(blob, filename) {
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export async function downloadCertificateFile(cert, language = 'id') {
  const safeBaseName = (cert.id || 'certificate').replace(/[^a-z0-9-_]/gi, '-');

  if (cert.imageUrl) {
    try {
      const response = await fetch(cert.imageUrl);
      const contentType = response.headers.get('content-type') || '';
      if (
        response.ok &&
        (contentType.startsWith('image/') || contentType === 'application/pdf')
      ) {
        const blob = await response.blob();
        const ext = cert.imageUrl.split('.').pop()?.split('?')[0] || 'jpg';
        triggerBlobDownload(blob, `${safeBaseName}.${ext}`);
        return `${safeBaseName}.${ext}`;
      }
    } catch {
      // Fallback to generated PDF below
    }
  }

  const pdfBlob = createCertificatePdfBlob(cert, language);
  const filename = `${safeBaseName}.pdf`;
  triggerBlobDownload(pdfBlob, filename);
  return filename;
}
