import RNFS from 'react-native-fs';
import {Platform} from 'react-native';

const getDocumentsPath = () => {
  return Platform.OS === 'ios'
    ? RNFS.DocumentDirectoryPath
    : RNFS.ExternalDirectoryPath || RNFS.DocumentDirectoryPath;
};

export async function saveTextToFile(
  text: string,
  filename?: string,
): Promise<string> {
  const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
  const name = filename || `ocr-result-${timestamp}`;
  const filePath = `${getDocumentsPath()}/${name}.txt`;

  await RNFS.writeFile(filePath, text, 'utf8');

  return filePath;
}

export async function listSavedFiles(): Promise<string[]> {
  const path = getDocumentsPath();
  const files = await RNFS.readDir(path);

  return files
    .filter(file => file.name.endsWith('.txt'))
    .map(file => file.path);
}

export async function readSavedFile(filePath: string): Promise<string> {
  return RNFS.readFile(filePath, 'utf8');
}

export async function deleteSavedFile(filePath: string): Promise<void> {
  await RNFS.unlink(filePath);
}
