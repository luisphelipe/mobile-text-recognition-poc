import Share from 'react-native-share';
import Clipboard from '@react-native-clipboard/clipboard';
import {saveTextToFile} from './storage';

export async function copyToClipboard(text: string): Promise<void> {
  Clipboard.setString(text);
}

export async function shareText(text: string): Promise<void> {
  await Share.open({
    message: text,
    title: 'OCR Result',
  });
}

export async function shareAsFile(text: string): Promise<void> {
  const filePath = await saveTextToFile(text);

  await Share.open({
    url: `file://${filePath}`,
    type: 'text/plain',
    title: 'OCR Result',
  });
}
