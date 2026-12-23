import { contextBridge } from 'electron';

// Безопасный мост между renderer-процессом и Electron.
// Пока передаём только справочную информацию о среде выполнения;
// IPC-каналы будут добавляться по мере необходимости.
contextBridge.exposeInMainWorld('electronAPI', {
  platform: process.platform,
  versions: {
    electron: process.versions.electron,
    chrome: process.versions.chrome,
    node: process.versions.node,
  },
});
