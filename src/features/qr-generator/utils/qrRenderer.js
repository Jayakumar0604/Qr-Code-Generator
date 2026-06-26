import QRCode from 'qrcode';

// SVG paths for preset icons drawn on canvas
const PRESET_ICONS = {
  github: {
    path: 'M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.166 6.839 9.489.5.092.682-.217.682-.482 0-.237-.008-.866-.013-1.7-2.782.603-3.369-1.34-3.369-1.34-.454-1.156-1.11-1.462-1.11-1.462-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.831.092-.646.35-1.086.636-1.336-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.203 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.577.688.479C19.138 20.164 22 16.418 22 12c0-5.523-4.477-10-10-10z',
    viewBox: 24,
    color: '#24292e'
  },
  youtube: {
    path: 'M23.498 6.163a3.003 3.003 0 00-2.11-2.11C19.518 3.545 12 3.545 12 3.545s-7.518 0-9.388.508a3.003 3.003 0 00-2.11 2.11C0 8.033 0 12 0 12s0 3.967.502 5.837a3.003 3.003 0 002.11 2.11c1.87.508 9.388.508 9.388.508s7.518 0 9.388-.508a3.003 3.003 0 002.11-2.11C24 15.967 24 12 24 12s0-3.967-.502-5.837zM9.545 15.568V8.432L15.818 12l-6.273 3.568z',
    viewBox: 24,
    color: '#FF0000'
  },
  wifi: {
    path: 'M12 21a2 2 0 110-4 2 2 0 010 4zm7.071-7.071a10 10 0 00-14.142 0l1.414 1.414a8 8 0 0111.314 0l1.414-1.414zm3.536-3.536a15 15 0 00-21.214 0l1.414 1.414a13 13 0 0118.386 0l1.414-1.414zM24 6.828a20 20 0 00-24 0l1.414 1.414a18 18 0 0121.172 0L24 6.828z',
    viewBox: 24,
    color: '#007FFF'
  },
  mail: {
    path: 'M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z',
    viewBox: 24,
    color: '#D44638'
  },
  globe: {
    path: 'M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.53c-.26-.81-1-1.4-1.9-1.4h-1v-3c0-.55-.45-1-1-1h-6v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z',
    viewBox: 24,
    color: '#1DA1F2'
  },
  phone: {
    path: 'M20.01 15.38c-1.23 0-2.42-.2-3.53-.57a1 1 0 00-1.01.24l-2.2 2.2a15.045 15.045 0 01-6.59-6.59l2.2-2.21a.96.96 0 00.25-1A11.36 11.36 0 018.5 4c0-.55-.45-1-1-1H4c-.55 0-1 .45-1 1 0 9.39 7.61 17 17 17 .55 0 1-.45 1-1v-3.58c0-.55-.45-1-1-1z',
    viewBox: 24,
    color: '#4CAF50'
  }
};

/**
 * Checks if a cell coordinate belongs to one of the three finder patterns
 */
export const isFinderPattern = (row, col, size) => {
  // Top-Left Finder
  if (row < 7 && col < 7) return true;
  // Top-Right Finder
  if (row < 7 && col >= size - 7) return true;
  // Bottom-Left Finder
  if (row >= size - 7 && col < 7) return true;
  return false;
};

/**
 * Draws a single finder pattern (7x7) on canvas
 */
const drawFinderPattern = (ctx, x, y, cellSize, style) => {
  const outerSize = 7 * cellSize;
  const innerSize = 3 * cellSize;
  const innerOffset = 2 * cellSize;

  ctx.save();
  ctx.beginPath();
  
  if (style === 'rounded') {
    const r = cellSize * 2.2;
    ctx.roundRect(x, y, outerSize, outerSize, r);
    const rInnerSpace = cellSize * 1.2;
    ctx.roundRect(x + cellSize, y + cellSize, outerSize - 2 * cellSize, outerSize - 2 * cellSize, rInnerSpace);
  } else if (style === 'fully-rounded') {
    const r = outerSize / 2;
    ctx.arc(x + r, y + r, r, 0, Math.PI * 2);
    ctx.arc(x + r, y + r, r - cellSize, 0, Math.PI * 2, true);
  } else if (style === 'shield') {
    // Top-left, top-right, bottom-left rounded. Bottom-right sharp/squared!
    const r = cellSize * 2.2;
    ctx.roundRect(x, y, outerSize, outerSize, [r, r, 0, r]);
    ctx.roundRect(x + cellSize, y + cellSize, outerSize - 2 * cellSize, outerSize - 2 * cellSize, [r - cellSize, r - cellSize, 0, r - cellSize]);
  } else {
    // Square
    ctx.rect(x, y, outerSize, outerSize);
    ctx.rect(x + cellSize, y + cellSize, outerSize - 2 * cellSize, outerSize - 2 * cellSize);
  }
  
  ctx.fill('evenodd');

  // Inner Solid Dot
  ctx.beginPath();
  const ix = x + innerOffset;
  const iy = y + innerOffset;
  if (style === 'rounded' || style === 'shield') {
    const r = cellSize * 0.8;
    ctx.roundRect(ix, iy, innerSize, innerSize, r);
  } else if (style === 'fully-rounded') {
    const r = innerSize / 2;
    ctx.arc(ix + r, iy + r, r, 0, Math.PI * 2);
  } else {
    ctx.rect(ix, iy, innerSize, innerSize);
  }
  ctx.fill();
  ctx.restore();
};

/**
 * Draws a single data cell based on style
 */
const drawDataCell = (ctx, x, y, cellSize, style) => {
  ctx.beginPath();
  if (style === 'dots') {
    const r = cellSize * 0.42;
    ctx.arc(x + cellSize / 2, y + cellSize / 2, r, 0, Math.PI * 2);
    ctx.fill();
  } else if (style === 'rounded') {
    const r = cellSize * 0.28;
    ctx.roundRect(x + 0.5, y + 0.5, cellSize - 1, cellSize - 1, r);
    ctx.fill();
  } else if (style === 'classy') {
    // Draw diamond shape
    const cx = x + cellSize / 2;
    const cy = y + cellSize / 2;
    const size = cellSize * 0.5;
    ctx.moveTo(cx, cy - size);
    ctx.lineTo(cx + size, cy);
    ctx.lineTo(cx, cy + size);
    ctx.lineTo(cx - size, cy);
    ctx.closePath();
    ctx.fill();
  } else {
    // Square
    ctx.rect(x, y, cellSize, cellSize);
    ctx.fill();
  }
};

/**
 * Renders QR code onto the canvas element
 */
export const drawQrCanvas = async (canvas, text, options) => {
  if (!canvas || !text) return;

  const {
    errorCorrectionLevel = 'H',
    margin = 4,
    size = 400,
    dotsStyle = 'square',
    eyeStyle = 'square',
    fgType = 'solid',
    fgColor = '#1d4ed8',
    fgColorEnd = '#3b82f6',
    gradientType = 'linear',
    bgColor = '#ffffff',
    bgOpacity = 1.0,
    logoPreset = 'none',
    logoFile = null,
    logoSize = 0.2,
    logoBg = true
  } = options;

  const ctx = canvas.getContext('2d');
  
  // Set dimensions
  canvas.width = size;
  canvas.height = size;
  
  // Clear canvas
  ctx.clearRect(0, 0, size, size);

  // Draw Background
  ctx.save();
  ctx.fillStyle = bgColor;
  ctx.globalAlpha = bgOpacity;
  ctx.fillRect(0, 0, size, size);
  ctx.restore();

  // Create QR Code matrix
  const qr = QRCode.create(text, { errorCorrectionLevel });
  const modules = qr.modules;
  const qrGridSize = modules.size;
  
  // Calculate sizing
  const innerWidth = size - (margin * 2 * (size / qrGridSize)); // Rough margin calculations
  const totalGridUnits = qrGridSize + margin * 2;
  const cellSize = size / totalGridUnits;
  const marginSize = cellSize * margin;

  // Determine logo clearance area
  let hasLogo = logoPreset !== 'none' || logoFile;
  let clearanceStart = -1;
  let clearanceEnd = -1;

  if (hasLogo) {
    // Calculate required clearance
    const clearanceModules = Math.floor(qrGridSize * logoSize);
    // Ensure odd number for perfect center alignment
    const finalClearance = clearanceModules % 2 === 0 ? clearanceModules + 1 : clearanceModules;
    clearanceStart = Math.floor((qrGridSize - finalClearance) / 2);
    clearanceEnd = clearanceStart + finalClearance;
  }

  // Setup foreground colors/gradients
  ctx.save();
  if (fgType === 'gradient') {
    let grad;
    if (gradientType === 'linear') {
      grad = ctx.createLinearGradient(marginSize, marginSize, size - marginSize, marginSize);
    } else if (gradientType === 'diagonal') {
      grad = ctx.createLinearGradient(marginSize, marginSize, size - marginSize, size - marginSize);
    } else { // radial
      const cx = size / 2;
      const cy = size / 2;
      const r = size / Math.sqrt(2);
      grad = ctx.createRadialGradient(cx, cy, size * 0.05, cx, cy, r);
    }
    grad.addColorStop(0, fgColor);
    grad.addColorStop(1, fgColorEnd || fgColor);
    ctx.fillStyle = grad;
  } else {
    ctx.fillStyle = fgColor;
  }

  // Loop through matrix and draw
  for (let r = 0; r < qrGridSize; r++) {
    for (let c = 0; c < qrGridSize; c++) {
      // 1. Skip finder patterns (we'll draw them separately)
      if (isFinderPattern(r, c, qrGridSize)) continue;

      // 2. Skip center area if logo is enabled
      if (hasLogo && r >= clearanceStart && r < clearanceEnd && c >= clearanceStart && c < clearanceEnd) continue;

      // 3. Draw module if active
      if (modules.get(r, c)) {
        const x = marginSize + c * cellSize;
        const y = marginSize + r * cellSize;
        drawDataCell(ctx, x, y, cellSize, dotsStyle);
      }
    }
  }

  // Draw the 3 finder pattern eyes
  const eyeCoords = [
    { r: 0, c: 0 }, // Top-Left
    { r: 0, c: qrGridSize - 7 }, // Top-Right
    { r: qrGridSize - 7, c: 0 } // Bottom-Left
  ];

  eyeCoords.forEach(({ r, c }) => {
    const x = marginSize + c * cellSize;
    const y = marginSize + r * cellSize;
    drawFinderPattern(ctx, x, y, cellSize, eyeStyle);
  });
  
  ctx.restore();

  // Draw Logo in center
  if (hasLogo) {
    const logoAreaSize = (clearanceEnd - clearanceStart) * cellSize;
    const logoX = marginSize + clearanceStart * cellSize;
    const logoY = marginSize + clearanceStart * cellSize;
    
    ctx.save();
    
    // Draw background card under logo if selected
    if (logoBg) {
      ctx.fillStyle = bgColor;
      ctx.shadowColor = 'rgba(0, 0, 0, 0.15)';
      ctx.shadowBlur = 8;
      ctx.shadowOffsetX = 0;
      ctx.shadowOffsetY = 2;
      
      ctx.beginPath();
      ctx.roundRect(logoX + 1, logoY + 1, logoAreaSize - 2, logoAreaSize - 2, cellSize * 1.5);
      ctx.fill();
      
      // Reset shadow for logo itself
      ctx.shadowBlur = 0;
      ctx.shadowOffsetY = 0;
    }

    // Embed preset vector icon or loaded file
    const pad = logoBg ? cellSize * 0.6 : 0;
    const iconSize = logoAreaSize - pad * 2;
    const iconX = logoX + pad;
    const iconY = logoY + pad;

    if (logoFile) {
      try {
        const img = await loadImage(logoFile);
        ctx.drawImage(img, iconX, iconY, iconSize, iconSize);
      } catch (err) {
        console.error('Failed to load logo image file', err);
      }
    } else if (logoPreset !== 'none' && PRESET_ICONS[logoPreset]) {
      const preset = PRESET_ICONS[logoPreset];
      ctx.translate(iconX, iconY);
      const scale = iconSize / preset.viewBox;
      ctx.scale(scale, scale);
      
      ctx.fillStyle = preset.color;
      const path2D = new Path2D(preset.path);
      ctx.fill(path2D);
    }
    
    ctx.restore();
  }
};

/**
 * Promisified image loader for Canvas
 */
const loadImage = (src) => {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.src = src;
    img.onload = () => resolve(img);
    img.onerror = (e) => reject(e);
  });
};

/**
 * Generates an SVG string representation of the QR code
 * Useful for exporting premium vector drawings
 */
export const generateQrSVG = (text, options) => {
  const {
    errorCorrectionLevel = 'H',
    margin = 4,
    size = 400,
    dotsStyle = 'square',
    eyeStyle = 'square',
    fgType = 'solid',
    fgColor = '#1d4ed8',
    fgColorEnd = '#3b82f6',
    gradientType = 'linear',
    bgColor = '#ffffff',
    bgOpacity = 1.0,
    logoPreset = 'none',
    logoSize = 0.2
  } = options;

  const qr = QRCode.create(text, { errorCorrectionLevel });
  const modules = qr.modules;
  const qrGridSize = modules.size;
  const totalGridUnits = qrGridSize + margin * 2;
  const cellSize = size / totalGridUnits;
  const marginSize = cellSize * margin;

  let hasLogo = logoPreset !== 'none';
  let clearanceStart = -1;
  let clearanceEnd = -1;

  if (hasLogo) {
    const clearanceModules = Math.floor(qrGridSize * logoSize);
    const finalClearance = clearanceModules % 2 === 0 ? clearanceModules + 1 : clearanceModules;
    clearanceStart = Math.floor((qrGridSize - finalClearance) / 2);
    clearanceEnd = clearanceStart + finalClearance;
  }

  let paths = [];

  // Data modules path generator
  for (let r = 0; r < qrGridSize; r++) {
    for (let c = 0; c < qrGridSize; c++) {
      if (isFinderPattern(r, c, qrGridSize)) continue;
      if (hasLogo && r >= clearanceStart && r < clearanceEnd && c >= clearanceStart && c < clearanceEnd) continue;

      if (modules.get(r, c)) {
        const x = marginSize + c * cellSize;
        const y = marginSize + r * cellSize;
        
        if (dotsStyle === 'dots') {
          const rSize = cellSize * 0.42;
          const cx = x + cellSize / 2;
          const cy = y + cellSize / 2;
          paths.push(`M ${cx} ${cy} m -${rSize}, 0 a ${rSize},${rSize} 0 1,0 ${rSize*2},0 a ${rSize},${rSize} 0 1,0 -${rSize*2},0`);
        } else if (dotsStyle === 'rounded') {
          const rSize = cellSize * 0.28;
          paths.push(`M ${x + rSize} ${y} h ${cellSize - rSize * 2} a ${rSize},${rSize} 0 0 1 ${rSize},${rSize} v ${cellSize - rSize * 2} a ${rSize},${rSize} 0 0 1 -${rSize},${rSize} h -${cellSize - rSize * 2} a ${rSize},${rSize} 0 0 1 -${rSize},-${rSize} v -${cellSize - rSize * 2} a ${rSize},${rSize} 0 0 1 ${rSize},-${rSize} Z`);
        } else if (dotsStyle === 'classy') {
          const cx = x + cellSize / 2;
          const cy = y + cellSize / 2;
          const s = cellSize * 0.5;
          paths.push(`M ${cx} ${cy - s} L ${cx + s} ${cy} L ${cx} ${cy + s} L ${cx - s} ${cy} Z`);
        } else {
          paths.push(`M ${x} ${y} h ${cellSize} v ${cellSize} h -${cellSize} Z`);
        }
      }
    }
  }

  // Compile gradients definition if needed
  let defs = '';
  let fillUrl = fgColor;
  if (fgType === 'gradient') {
    fillUrl = 'url(#qr-gradient)';
    if (gradientType === 'linear') {
      defs = `<defs><linearGradient id="qr-gradient" x1="0%" y1="0%" x2="100%" y2="0%"><stop offset="0%" stop-color="${fgColor}" /><stop offset="100%" stop-color="${fgColorEnd}" /></linearGradient></defs>`;
    } else if (gradientType === 'diagonal') {
      defs = `<defs><linearGradient id="qr-gradient" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="${fgColor}" /><stop offset="100%" stop-color="${fgColorEnd}" /></linearGradient></defs>`;
    } else {
      defs = `<defs><radialGradient id="qr-gradient" cx="50%" cy="50%" r="50%" fx="50%" fy="50%"><stop offset="0%" stop-color="${fgColor}" /><stop offset="100%" stop-color="${fgColorEnd}" /></radialGradient></defs>`;
    }
  }

  // Draw finder pattern SVGs
  const getFinderSVGPath = (x, y, cellSize, style) => {
    const outerSize = 7 * cellSize;
    const innerSize = 3 * cellSize;
    const innerOffset = 2 * cellSize;
    
    let outerPath = '';
    let innerPath = '';
    
    if (style === 'rounded') {
      const r = cellSize * 2.2;
      const ri = cellSize * 1.2;
      outerPath = `M ${x + r} ${y} h ${outerSize - r*2} a ${r},${r} 0 0 1 ${r},${r} v ${outerSize - r*2} a ${r},${r} 0 0 1 -${r},${r} h -${outerSize - r*2} a ${r},${r} 0 0 1 -${r},-${r} v -${outerSize - r*2} a ${r},${r} 0 0 1 ${r},-${r} Z M ${x + cellSize + ri} ${y + cellSize} h ${outerSize - cellSize*2 - ri*2} a ${ri},${ri} 0 0 1 ${ri},${ri} v ${outerSize - cellSize*2 - ri*2} a ${ri},${ri} 0 0 1 -${ri},${ri} h -${outerSize - cellSize*2 - ri*2} a ${ri},${ri} 0 0 1 -${ri},-${ri} v -${outerSize - cellSize*2 - ri*2} a ${ri},${ri} 0 0 1 ${ri},-${ri} Z`;
      
      const rInner = cellSize * 0.8;
      innerPath = `M ${x + innerOffset + rInner} ${y + innerOffset} h ${innerSize - rInner*2} a ${rInner},${rInner} 0 0 1 ${rInner},${rInner} v ${innerSize - rInner*2} a ${rInner},${rInner} 0 0 1 -${rInner},${rInner} h -${innerSize - rInner*2} a ${rInner},${rInner} 0 0 1 -${rInner},-${rInner} v -${innerSize - rInner*2} a ${rInner},${rInner} 0 0 1 ${rInner},-${rInner} Z`;
    } else if (style === 'fully-rounded') {
      const r = outerSize / 2;
      const ri = r - cellSize;
      outerPath = `M ${x + r} ${y} a ${r},${r} 0 1 0 0,${outerSize} a ${r},${r} 0 1 0 0,-${outerSize} Z M ${x + r} ${y + cellSize} a ${ri},${ri} 0 1 1 0,${ri*2} a ${ri},${ri} 0 1 1 0,-${ri*2} Z`;
      
      const rInner = innerSize / 2;
      innerPath = `M ${x + innerOffset + rInner} ${y + innerOffset} a ${rInner},${rInner} 0 1 0 0,${innerSize} a ${rInner},${rInner} 0 1 0 0,-${innerSize} Z`;
    } else if (style === 'shield') {
      const r = cellSize * 2.2;
      const ri = cellSize * 1.2;
      // Shield: top-left, top-right, bottom-left rounded. Bottom-right sharp/squared.
      outerPath = `M ${x + r} ${y} h ${outerSize - r*2} a ${r},${r} 0 0 1 ${r},${r} v ${outerSize - r} L ${x + outerSize} ${y + outerSize} H ${x + r} a ${r},${r} 0 0 1 -${r},-${r} v -${outerSize - r*2} a ${r},${r} 0 0 1 ${r},-${r} Z M ${x + cellSize + ri} ${y + cellSize} h ${outerSize - cellSize*2 - ri*2} a ${ri},${ri} 0 0 1 ${ri},${ri} v ${outerSize - cellSize*2 - ri} L ${x + outerSize - cellSize} ${y + outerSize - cellSize} H ${x + cellSize + ri} a ${ri},${ri} 0 0 1 -${ri},-${ri} v -${outerSize - cellSize*2 - ri*2} a ${ri},${ri} 0 0 1 ${ri},-${ri} Z`;
      
      const rInner = cellSize * 0.8;
      innerPath = `M ${x + innerOffset + rInner} ${y + innerOffset} h ${innerSize - rInner*2} a ${rInner},${rInner} 0 0 1 ${rInner},${rInner} v ${innerSize - rInner*2} a ${rInner},${rInner} 0 0 1 -${rInner},${rInner} h -${innerSize - rInner*2} a ${rInner},${rInner} 0 0 1 -${rInner},-${rInner} v -${innerSize - rInner*2} a ${rInner},${rInner} 0 0 1 ${rInner},-${rInner} Z`;
    } else {
      // Square
      outerPath = `M ${x} ${y} h ${outerSize} v ${outerSize} h -${outerSize} Z M ${x + cellSize} ${y + cellSize} h ${outerSize - cellSize*2} v ${outerSize - cellSize*2} h -${outerSize + cellSize*2} Z`;
      innerPath = `M ${x + innerOffset} ${y + innerOffset} h ${innerSize} v ${innerSize} h -${innerSize} Z`;
    }

    return `${outerPath} ${innerPath}`;
  };

  const eyePaths = [
    getFinderSVGPath(marginSize, marginSize, cellSize, eyeStyle),
    getFinderSVGPath(marginSize + (qrGridSize - 7) * cellSize, marginSize, cellSize, eyeStyle),
    getFinderSVGPath(marginSize, marginSize + (qrGridSize - 7) * cellSize, cellSize, eyeStyle)
  ].join(' ');

  // Add background XML
  const bgRect = `<rect width="${size}" height="${size}" fill="${bgColor}" fill-opacity="${bgOpacity}" />`;

  // Predefined logo presets SVG embeds
  let logoSVG = '';
  if (hasLogo && PRESET_ICONS[logoPreset]) {
    const logoAreaSize = (clearanceEnd - clearanceStart) * cellSize;
    const logoX = marginSize + clearanceStart * cellSize;
    const logoY = marginSize + clearanceStart * cellSize;
    
    // Background card under logo
    let logoBgSVG = '';
    if (options.logoBg) {
      const r = cellSize * 1.5;
      logoBgSVG = `<rect x="${logoX + 1}" y="${logoY + 1}" width="${logoAreaSize - 2}" height="${logoAreaSize - 2}" rx="${r}" ry="${r}" fill="${bgColor}" filter="drop-shadow(0px 2px 4px rgba(0,0,0,0.15))" />`;
    }

    const pad = options.logoBg ? cellSize * 0.6 : 0;
    const iconSize = logoAreaSize - pad * 2;
    const iconX = logoX + pad;
    const iconY = logoY + pad;

    const preset = PRESET_ICONS[logoPreset];
    const scale = iconSize / preset.viewBox;

    logoSVG = `${logoBgSVG}<g transform="translate(${iconX}, ${iconY}) scale(${scale})"><path d="${preset.path}" fill="${preset.color}" /></g>`;
  }

  // Combine into final SVG
  return `<?xml version="1.0" encoding="utf-8"?>
<svg xmlns="http://www.w3.org/2000/svg" version="1.1" width="${size}" height="${size}" viewBox="0 0 ${size} ${size}">
  ${defs}
  ${bgRect}
  <path d="${paths.join(' ')} ${eyePaths}" fill="${fillUrl}" fill-rule="evenodd" />
  ${logoSVG}
</svg>`;
};
