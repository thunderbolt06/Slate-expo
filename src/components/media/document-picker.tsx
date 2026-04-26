import { Platform } from 'react-native';
import * as DocumentPicker from 'expo-document-picker';

export type PickedDoc = {
  uri: string;
  name: string;
  mimeType: string;
  size: number;
  /** Web only — actual File for direct FormData append. */
  file?: File;
};

export async function pickPdf(): Promise<PickedDoc | null> {
  const res = await DocumentPicker.getDocumentAsync({
    type: 'application/pdf',
    copyToCacheDirectory: true,
    multiple: false,
  });
  if (res.canceled) return null;
  const asset = res.assets[0];
  if (!asset) return null;
  return {
    uri: asset.uri,
    name: asset.name,
    mimeType: asset.mimeType ?? 'application/pdf',
    size: asset.size ?? 0,
    file: Platform.OS === 'web' ? (asset.file as File | undefined) : undefined,
  };
}
