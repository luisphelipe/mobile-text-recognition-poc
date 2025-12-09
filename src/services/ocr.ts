import MlkitOcr from 'react-native-mlkit-ocr';

export interface Bounding {
  left: number;
  top: number;
  width: number;
  height: number;
}

export interface OCRLine {
  text: string;
  bounding: Bounding;
}

export interface OCRBlock {
  text: string;
  lines: OCRLine[];
  bounding: Bounding;
}

export interface OCRResult {
  text: string;
  blocks: OCRBlock[];
}

export async function recognizeText(imagePath: string): Promise<OCRResult> {
  const result = await MlkitOcr.detectFromUri(imagePath);

  const blocks: OCRBlock[] = result.map(block => ({
    text: block.text,
    bounding: block.bounding,
    lines: block.lines.map(line => ({
      text: line.text,
      bounding: line.bounding,
    })),
  }));

  const text = formatTextWithLayout(blocks);

  return {text, blocks};
}

function formatTextWithLayout(blocks: OCRBlock[]): string {
  // Collect all lines with their positions
  const allLines: OCRLine[] = blocks.flatMap(block => block.lines);

  if (allLines.length === 0) {
    return '';
  }

  // Sort lines by vertical position (top)
  const sortedLines = [...allLines].sort((a, b) => a.bounding.top - b.bounding.top);

  // Group lines into rows based on vertical overlap
  const rows: OCRLine[][] = [];
  let currentRow: OCRLine[] = [];
  let currentRowTop = 0;
  let currentRowBottom = 0;

  for (const line of sortedLines) {
    const lineTop = line.bounding.top;
    const lineBottom = lineTop + line.bounding.height;
    const lineMidpoint = lineTop + line.bounding.height / 2;

    if (currentRow.length === 0) {
      currentRow.push(line);
      currentRowTop = lineTop;
      currentRowBottom = lineBottom;
    } else {
      // Check if this line overlaps vertically with current row
      // Use midpoint check: if the midpoint is within the current row bounds
      const overlapThreshold = Math.min(line.bounding.height, currentRowBottom - currentRowTop) * 0.5;
      const overlaps = lineMidpoint >= currentRowTop - overlapThreshold &&
                       lineMidpoint <= currentRowBottom + overlapThreshold;

      if (overlaps) {
        currentRow.push(line);
        currentRowBottom = Math.max(currentRowBottom, lineBottom);
      } else {
        // Start a new row
        rows.push(currentRow);
        currentRow = [line];
        currentRowTop = lineTop;
        currentRowBottom = lineBottom;
      }
    }
  }

  if (currentRow.length > 0) {
    rows.push(currentRow);
  }

  // Sort each row by horizontal position (left) and format
  const formattedRows = rows.map(row => {
    const sortedRow = [...row].sort((a, b) => a.bounding.left - b.bounding.left);

    if (sortedRow.length === 1) {
      return sortedRow[0].text;
    }

    // For multiple columns, add spacing based on gaps
    let result = '';
    for (let i = 0; i < sortedRow.length; i++) {
      if (i > 0) {
        const prevLine = sortedRow[i - 1];
        const currLine = sortedRow[i];
        const gap = currLine.bounding.left - (prevLine.bounding.left + prevLine.bounding.width);

        // Add tab for significant gaps (likely columns), space otherwise
        if (gap > prevLine.bounding.height * 2) {
          result += '\t\t';
        } else {
          result += ' ';
        }
      }
      result += sortedRow[i].text;
    }
    return result;
  });

  return formattedRows.join('\n');
}
