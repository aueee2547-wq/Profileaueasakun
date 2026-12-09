/**
 * Self-contained QR Code Model 2 Generator (UTF-8 Byte Mode, Versions 1–10)
 * Zero external dependencies — outputs boolean matrix, SVG string, or Canvas draw.
 */
(function (global) {
  "use strict";

  // Galois Field GF(256) with primitive polynomial 0x11D
  const GF_EXP = new Uint8Array(512);
  const GF_LOG = new Uint8Array(256);
  (function initGF() {
    let x = 1;
    for (let i = 0; i < 255; i++) {
      GF_EXP[i] = x;
      GF_LOG[x] = i;
      x <<= 1;
      if (x & 0x100) x ^= 0x11d;
    }
    for (let i = 255; i < 512; i++) {
      GF_EXP[i] = GF_EXP[i - 255];
    }
  })();

  function gfMul(a, b) {
    if (a === 0 || b === 0) return 0;
    return GF_EXP[GF_LOG[a] + GF_LOG[b]];
  }

  function rsGeneratorPoly(degree) {
    let poly = [1];
    for (let i = 0; i < degree; i++) {
      const next = new Array(poly.length + 1).fill(0);
      const factor = GF_EXP[i];
      for (let j = 0; j < poly.length; j++) {
        next[j] ^= poly[j];
        next[j + 1] ^= gfMul(poly[j], factor);
      }
      poly = next;
    }
    return poly;
  }

  function rsComputeRemainder(data, ecCount) {
    const gen = rsGeneratorPoly(ecCount);
    const res = new Uint8Array(data.length + ecCount);
    res.set(data, 0);
    for (let i = 0; i < data.length; i++) {
      const coef = res[i];
      if (coef !== 0) {
        for (let j = 1; j < gen.length; j++) {
          res[i + j] ^= gfMul(gen[j], coef);
        }
      }
    }
    return res.slice(data.length);
  }

  // EC level format indicator bits: L=1, M=0, Q=3, H=2
  const EC_LEVELS = {
    L: { index: 0, formatBits: 1 },
    M: { index: 1, formatBits: 0 },
    Q: { index: 2, formatBits: 3 },
    H: { index: 3, formatBits: 2 }
  };

  // Versions 1..10: [ecPerBlock, [group1Count, group1Data], [group2Count, group2Data]]
  // Ordered by [L, M, Q, H]
  const RS_BLOCKS = {
    1:  [[7,  [1, 19]], [10, [1, 16]], [13, [1, 13]], [17, [1, 9]]],
    2:  [[10, [1, 34]], [16, [1, 28]], [22, [1, 22]], [28, [1, 16]]],
    3:  [[15, [1, 55]], [26, [1, 44]], [18, [2, 17]], [22, [2, 13]]],
    4:  [[20, [1, 80]], [18, [2, 32]], [26, [2, 24]], [16, [4, 9]]],
    5:  [[26, [1, 108]], [24, [2, 43]], [18, [2, 15], [2, 16]], [22, [2, 11], [2, 12]]],
    6:  [[18, [2, 68]], [16, [4, 27]], [24, [4, 19]], [28, [4, 15]]],
    7:  [[20, [2, 78]], [18, [4, 31]], [18, [2, 14], [4, 15]], [26, [4, 13], [1, 14]]],
    8:  [[24, [2, 97]], [22, [2, 38], [2, 39]], [22, [4, 18], [2, 19]], [26, [4, 14], [2, 15]]],
    9:  [[30, [2, 116]], [22, [3, 36], [2, 37]], [20, [4, 16], [4, 17]], [24, [4, 12], [4, 13]]],
    10: [[18, [2, 68], [2, 69]], [26, [4, 43], [1, 44]], [24, [6, 19], [2, 20]], [28, [6, 15], [2, 16]]]
  };

  const ALIGNMENT_POS = {
    1: [],
    2: [6, 18],
    3: [6, 22],
    4: [6, 26],
    5: [6, 30],
    6: [6, 34],
    7: [6, 22, 38],
    8: [6, 24, 42],
    9: [6, 26, 46],
    10: [6, 28, 50]
  };

  function utf8Bytes(str) {
    if (typeof TextEncoder !== "undefined") {
      return Array.from(new TextEncoder().encode(str));
    }
    const out = [];
    for (let i = 0; i < str.length; i++) {
      let c = str.charCodeAt(i);
      if (c < 0x80) out.push(c);
      else if (c < 0x800) out.push(0xc0 | (c >> 6), 0x80 | (c & 0x3f));
      else if (c >= 0xd800 && c <= 0xdbff && i + 1 < str.length) {
        const c2 = str.charCodeAt(++i);
        const cp = 0x10000 + (((c & 0x3ff) << 10) | (c2 & 0x3ff));
        out.push(0xf0 | (cp >> 18), 0x80 | ((cp >> 12) & 0x3f), 0x80 | ((cp >> 6) & 0x3f), 0x80 | (cp & 0x3f));
      } else {
        out.push(0xe0 | (c >> 12), 0x80 | ((c >> 6) & 0x3f), 0x80 | (c & 0x3f));
      }
    }
    return out;
  }

  function getTotalDataBytes(version, ecIdx) {
    const spec = RS_BLOCKS[version][ecIdx];
    let total = 0;
    for (let i = 1; i < spec.length; i++) {
      total += spec[i][0] * spec[i][1];
    }
    return total;
  }

  function chooseVersion(byteLen, ecIdx) {
    for (let v = 1; v <= 10; v++) {
      const charCountBits = v <= 9 ? 8 : 16;
      const neededBits = 4 + charCountBits + byteLen * 8;
      const capacityBits = getTotalDataBytes(v, ecIdx) * 8;
      if (neededBits <= capacityBits) return v;
    }
    throw new Error("URL is too long for QR Code Version 1–10");
  }

  function encodeData(bytes, version, ecIdx) {
    const totalDataBytes = getTotalDataBytes(version, ecIdx);
    const totalDataBits = totalDataBytes * 8;
    const bits = [];

    function pushBits(val, len) {
      for (let i = len - 1; i >= 0; i--) {
        bits.push((val >>> i) & 1);
      }
    }

    // Mode indicator: Byte mode = 0100
    pushBits(0b0100, 4);
    // Character count
    pushBits(bytes.length, version <= 9 ? 8 : 16);
    // Payload bytes
    for (let i = 0; i < bytes.length; i++) {
      pushBits(bytes[i], 8);
    }
    // Terminator (up to 4 zero bits)
    const terminatorLen = Math.min(4, totalDataBits - bits.length);
    pushBits(0, terminatorLen);
    // Pad to byte boundary
    while (bits.length % 8 !== 0) bits.push(0);

    const dataBytes = [];
    for (let i = 0; i < bits.length; i += 8) {
      let b = 0;
      for (let j = 0; j < 8; j++) b = (b << 1) | bits[i + j];
      dataBytes.push(b);
    }

    // Pad codewords 0xEC, 0x11
    let padToggle = 0;
    while (dataBytes.length < totalDataBytes) {
      dataBytes.push(padToggle === 0 ? 0xec : 0x11);
      padToggle ^= 1;
    }

    // Split into RS blocks and compute EC bytes
    const spec = RS_BLOCKS[version][ecIdx];
    const ecCount = spec[0];
    const blocks = [];
    const ecBlocks = [];
    let offset = 0;

    for (let g = 1; g < spec.length; g++) {
      const [count, size] = spec[g];
      for (let b = 0; b < count; b++) {
        const block = dataBytes.slice(offset, offset + size);
        offset += size;
        blocks.push(block);
        ecBlocks.push(rsComputeRemainder(block, ecCount));
      }
    }

    // Interleave data codewords, then EC codewords
    const codewords = [];
    const maxDataLen = Math.max(...blocks.map((b) => b.length));
    for (let i = 0; i < maxDataLen; i++) {
      for (let b = 0; b < blocks.length; b++) {
        if (i < blocks[b].length) codewords.push(blocks[b][i]);
      }
    }
    for (let i = 0; i < ecCount; i++) {
      for (let b = 0; b < ecBlocks.length; b++) {
        codewords.push(ecBlocks[b][i]);
      }
    }

    return codewords;
  }

  function createMatrix(size) {
    return Array.from({ length: size }, () => new Int8Array(size).fill(-1));
  }

  function drawFinder(modules, isFunc, row, col) {
    const size = modules.length;
    for (let dr = -1; dr <= 7; dr++) {
      for (let dc = -1; dc <= 7; dc++) {
        const r = row + dr;
        const c = col + dc;
        if (r < 0 || r >= size || c < 0 || c >= size) continue;
        const on =
          dr >= 0 && dr <= 6 && dc >= 0 && dc <= 6 &&
          (dr === 0 || dr === 6 || dc === 0 || dc === 6 ||
            (dr >= 2 && dr <= 4 && dc >= 2 && dc <= 4));
        modules[r][c] = on ? 1 : 0;
        isFunc[r][c] = 1;
      }
    }
  }

  function drawAlignment(modules, isFunc, row, col) {
    for (let dr = -2; dr <= 2; dr++) {
      for (let dc = -2; dc <= 2; dc++) {
        const on = Math.max(Math.abs(dr), Math.abs(dc)) !== 1;
        modules[row + dr][col + dc] = on ? 1 : 0;
        isFunc[row + dr][col + dc] = 1;
      }
    }
  }

  function computeFormatBits(ecFormatBits, maskId) {
    const data = (ecFormatBits << 3) | maskId;
    let rem = data;
    for (let i = 0; i < 10; i++) {
      rem = (rem << 1) ^ ((rem >>> 9) * 0x537);
    }
    return ((data << 10) | rem) ^ 0x5412;
  }

  function computeVersionBits(version) {
    let rem = version;
    for (let i = 0; i < 12; i++) {
      rem = (rem << 1) ^ ((rem >>> 11) * 0x1f25);
    }
    return (version << 12) | rem;
  }

  function drawFormatInfo(modules, isFunc, ecFormatBits, maskId) {
    const size = modules.length;
    const bits = computeFormatBits(ecFormatBits, maskId);
    for (let i = 0; i < 15; i++) {
      const bit = (bits >>> i) & 1;
      // Vertical strip
      if (i < 6) {
        modules[i][8] = bit;
        isFunc[i][8] = 1;
      } else if (i < 8) {
        modules[i + 1][8] = bit;
        isFunc[i + 1][8] = 1;
      } else {
        modules[size - 15 + i][8] = bit;
        isFunc[size - 15 + i][8] = 1;
      }
      // Horizontal strip
      if (i < 8) {
        modules[8][size - 1 - i] = bit;
        isFunc[8][size - 1 - i] = 1;
      } else if (i < 9) {
        modules[8][15 - i] = bit;
        isFunc[8][15 - i] = 1;
      } else {
        modules[8][14 - i] = bit;
        isFunc[8][14 - i] = 1;
      }
    }
    // Dark module
    modules[size - 8][8] = 1;
    isFunc[size - 8][8] = 1;
  }

  function drawVersionInfo(modules, isFunc, version) {
    if (version < 7) return;
    const size = modules.length;
    const bits = computeVersionBits(version);
    for (let i = 0; i < 18; i++) {
      const bit = (bits >>> i) & 1;
      const a = size - 11 + (i % 3);
      const b = Math.floor(i / 3);
      modules[a][b] = bit;
      isFunc[a][b] = 1;
      modules[b][a] = bit;
      isFunc[b][a] = 1;
    }
  }

  function setupFunctionPatterns(version, ecFormatBits) {
    const size = version * 4 + 17;
    const modules = createMatrix(size);
    const isFunc = Array.from({ length: size }, () => new Uint8Array(size));

    // Finder patterns + separators
    drawFinder(modules, isFunc, 0, 0);
    drawFinder(modules, isFunc, 0, size - 7);
    drawFinder(modules, isFunc, size - 7, 0);

    // Timing patterns
    for (let i = 8; i < size - 8; i++) {
      const bit = i % 2 === 0 ? 1 : 0;
      modules[6][i] = bit;
      isFunc[6][i] = 1;
      modules[i][6] = bit;
      isFunc[i][6] = 1;
    }

    // Alignment patterns
    const pos = ALIGNMENT_POS[version];
    for (let i = 0; i < pos.length; i++) {
      for (let j = 0; j < pos.length; j++) {
        if ((i === 0 && j === 0) || (i === 0 && j === pos.length - 1) || (i === pos.length - 1 && j === 0)) {
          continue;
        }
        drawAlignment(modules, isFunc, pos[i], pos[j]);
      }
    }

    // Reserve format + version info areas
    drawFormatInfo(modules, isFunc, ecFormatBits, 0);
    drawVersionInfo(modules, isFunc, version);

    return { modules, isFunc };
  }

  function placeCodewords(modules, isFunc, codewords) {
    const size = modules.length;
    let bitIndex = 0;
    const totalBits = codewords.length * 8;
    let upward = true;

    for (let right = size - 1; right >= 1; right -= 2) {
      if (right === 6) right = 5;
      for (let vert = 0; vert < size; vert++) {
        const r = upward ? size - 1 - vert : vert;
        for (let lr = 0; lr < 2; lr++) {
          const c = right - lr;
          if (!isFunc[r][c]) {
            let bit = 0;
            if (bitIndex < totalBits) {
              bit = (codewords[bitIndex >>> 3] >>> (7 - (bitIndex & 7))) & 1;
              bitIndex++;
            }
            modules[r][c] = bit;
          }
        }
      }
      upward = !upward;
    }
  }

  function maskCondition(maskId, r, c) {
    switch (maskId) {
      case 0: return (r + c) % 2 === 0;
      case 1: return r % 2 === 0;
      case 2: return c % 3 === 0;
      case 3: return (r + c) % 3 === 0;
      case 4: return (Math.floor(r / 2) + Math.floor(c / 3)) % 2 === 0;
      case 5: return ((r * c) % 2 + (r * c) % 3) === 0;
      case 6: return (((r * c) % 2 + (r * c) % 3) % 2) === 0;
      case 7: return (((r + c) % 2 + (r * c) % 3) % 2) === 0;
      default: return false;
    }
  }

  function applyMask(modules, isFunc, maskId) {
    const size = modules.length;
    const out = modules.map((row) => Int8Array.from(row));
    for (let r = 0; r < size; r++) {
      for (let c = 0; c < size; c++) {
        if (!isFunc[r][c] && maskCondition(maskId, r, c)) {
          out[r][c] ^= 1;
        }
      }
    }
    return out;
  }

  function computePenalty(m) {
    const size = m.length;
    let penalty = 0;

    // Rule 1: 5+ consecutive same-color modules in row/col
    for (let r = 0; r < size; r++) {
      let runColor = -1, runLen = 0;
      for (let c = 0; c < size; c++) {
        if (m[r][c] === runColor) {
          runLen++;
          if (runLen === 5) penalty += 3;
          else if (runLen > 5) penalty += 1;
        } else {
          runColor = m[r][c];
          runLen = 1;
        }
      }
    }
    for (let c = 0; c < size; c++) {
      let runColor = -1, runLen = 0;
      for (let r = 0; r < size; r++) {
        if (m[r][c] === runColor) {
          runLen++;
          if (runLen === 5) penalty += 3;
          else if (runLen > 5) penalty += 1;
        } else {
          runColor = m[r][c];
          runLen = 1;
        }
      }
    }

    // Rule 2: 2x2 blocks of same color
    for (let r = 0; r < size - 1; r++) {
      for (let c = 0; c < size - 1; c++) {
        const v = m[r][c];
        if (v === m[r][c + 1] && v === m[r + 1][c] && v === m[r + 1][c + 1]) {
          penalty += 3;
        }
      }
    }

    // Rule 3: 1:1:3:1:1 finder-like pattern with 4 light modules
    function checkFinderRun(arr) {
      let count = 0;
      for (let i = 0; i <= arr.length - 11; i++) {
        if (
          arr[i] === 1 && arr[i + 1] === 0 && arr[i + 2] === 1 && arr[i + 3] === 1 &&
          arr[i + 4] === 1 && arr[i + 5] === 0 && arr[i + 6] === 1 &&
          arr[i + 7] === 0 && arr[i + 8] === 0 && arr[i + 9] === 0 && arr[i + 10] === 0
        ) count++;
        if (
          arr[i] === 0 && arr[i + 1] === 0 && arr[i + 2] === 0 && arr[i + 3] === 0 &&
          arr[i + 4] === 1 && arr[i + 5] === 0 && arr[i + 6] === 1 &&
          arr[i + 7] === 1 && arr[i + 8] === 1 && arr[i + 9] === 0 && arr[i + 10] === 1
        ) count++;
      }
      return count * 40;
    }
    for (let r = 0; r < size; r++) penalty += checkFinderRun(m[r]);
    for (let c = 0; c < size; c++) {
      const col = [];
      for (let r = 0; r < size; r++) col.push(m[r][c]);
      penalty += checkFinderRun(col);
    }

    // Rule 4: balance of dark modules
    let dark = 0;
    for (let r = 0; r < size; r++) {
      for (let c = 0; c < size; c++) {
        if (m[r][c] === 1) dark++;
      }
    }
    const total = size * size;
    const k = Math.floor(Math.abs(dark * 20 - total * 10) / total);
    penalty += k * 10;

    return penalty;
  }

  function generate(text, ecLevel = "M") {
    const ec = EC_LEVELS[ecLevel] || EC_LEVELS.M;
    const bytes = utf8Bytes(String(text || ""));
    const version = chooseVersion(bytes.length, ec.index);
    const codewords = encodeData(bytes, version, ec.index);
    const { modules, isFunc } = setupFunctionPatterns(version, ec.formatBits);
    placeCodewords(modules, isFunc, codewords);

    let bestMask = 0;
    let bestMatrix = null;
    let bestPenalty = Infinity;

    for (let mask = 0; mask < 8; mask++) {
      const masked = applyMask(modules, isFunc, mask);
      drawFormatInfo(masked, isFunc, ec.formatBits, mask);
      const p = computePenalty(masked);
      if (p < bestPenalty) {
        bestPenalty = p;
        bestMask = mask;
        bestMatrix = masked;
      }
    }

    return {
      version,
      mask: bestMask,
      size: bestMatrix.length,
      matrix: bestMatrix
    };
  }

  function toSVG(text, opts = {}) {
    const {
      ecLevel = "M",
      fg = "#0f2942",
      bg = "#ffffff",
      margin = 3,
      sizePx = 280,
      rounded = true
    } = opts;
    const qr = generate(text, ecLevel);
    const n = qr.size;
    const total = n + margin * 2;
    const rects = [];

    for (let r = 0; r < n; r++) {
      for (let c = 0; c < n; c++) {
        if (qr.matrix[r][c] === 1) {
          const rx = rounded ? ' rx="0.22"' : "";
          rects.push(`<rect x="${c + margin}" y="${r + margin}" width="1.02" height="1.02"${rx}/>`);
        }
      }
    }

    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${total} ${total}" width="${sizePx}" height="${sizePx}" shape-rendering="${rounded ? "geometricPrecision" : "crispEdges"}" role="img" aria-label="QR Code">
  <rect width="${total}" height="${total}" fill="${bg}"/>
  <g fill="${fg}">${rects.join("")}</g>
</svg>`;
  }

  function drawToCanvas(canvas, text, opts = {}) {
    const {
      ecLevel = "M",
      fg = "#0f2942",
      bg = "#ffffff",
      margin = 4,
      pixelSize = 1024,
      caption = ""
    } = opts;
    const qr = generate(text, ecLevel);
    const n = qr.size;
    const total = n + margin * 2;
    const extraBottom = caption ? Math.round(pixelSize * 0.14) : 0;

    canvas.width = pixelSize;
    canvas.height = pixelSize + extraBottom;

    const ctx = canvas.getContext("2d");
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    const mod = pixelSize / total;
    ctx.fillStyle = fg;
    for (let r = 0; r < n; r++) {
      for (let c = 0; c < n; c++) {
        if (qr.matrix[r][c] === 1) {
          const x = Math.floor((c + margin) * mod);
          const y = Math.floor((r + margin) * mod);
          const w = Math.ceil((c + margin + 1) * mod) - x;
          const h = Math.ceil((r + margin + 1) * mod) - y;
          ctx.fillRect(x, y, w, h);
        }
      }
    }

    if (caption) {
      ctx.fillStyle = fg;
      ctx.font = `600 ${Math.round(pixelSize * 0.048)}px "Sarabun", "Inter", system-ui, sans-serif`;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(caption, pixelSize / 2, pixelSize + extraBottom * 0.42);
    }

    return qr;
  }

  global.PortfolioQR = {
    generate,
    toSVG,
    drawToCanvas
  };
})(window);
