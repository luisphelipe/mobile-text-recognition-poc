import {useState, useCallback} from 'react';
import {recognizeText, OCRResult} from '../services/ocr';

interface UseOCRReturn {
  result: OCRResult | null;
  isProcessing: boolean;
  error: string | null;
  processImage: (imagePath: string) => Promise<void>;
  reset: () => void;
}

export function useOCR(): UseOCRReturn {
  const [result, setResult] = useState<OCRResult | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const processImage = useCallback(async (imagePath: string) => {
    setIsProcessing(true);
    setError(null);

    try {
      const ocrResult = await recognizeText(imagePath);
      setResult(ocrResult);
    } catch (err) {
      const message =
        err instanceof Error ? err.message : 'Failed to recognize text';
      setError(message);
    } finally {
      setIsProcessing(false);
    }
  }, []);

  const reset = useCallback(() => {
    setResult(null);
    setError(null);
    setIsProcessing(false);
  }, []);

  return {result, isProcessing, error, processImage, reset};
}
