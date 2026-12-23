export interface ElectronVersions {
  electron: string;
  chrome: string;
  node: string;
}

export interface ElectronAPI {
  platform: string;
  versions: ElectronVersions;
}
