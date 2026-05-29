import { contextBridge, ipcRenderer } from 'electron'

const api = {
  clients: {
    list: () => ipcRenderer.invoke('clients:list'),
    get: (id: string) => ipcRenderer.invoke('clients:get', id),
    create: (data: unknown) => ipcRenderer.invoke('clients:create', data),
    update: (id: string, data: unknown) => ipcRenderer.invoke('clients:update', id, data),
    delete: (id: string) => ipcRenderer.invoke('clients:delete', id),
  },
  posts: {
    list: (filters?: unknown) => ipcRenderer.invoke('posts:list', filters),
    get: (id: string) => ipcRenderer.invoke('posts:get', id),
    create: (data: unknown) => ipcRenderer.invoke('posts:create', data),
    update: (id: string, data: unknown) => ipcRenderer.invoke('posts:update', id, data),
    delete: (id: string) => ipcRenderer.invoke('posts:delete', id),
    duplicate: (id: string) => ipcRenderer.invoke('posts:duplicate', id),
  },
  media: {
    list: (clientId?: string) => ipcRenderer.invoke('media:list', clientId),
    upload: (params: unknown) => ipcRenderer.invoke('media:upload', params),
    delete: (id: string) => ipcRenderer.invoke('media:delete', id),
  },
  approvals: {
    list: (postId?: string) => ipcRenderer.invoke('approvals:list', postId),
    create: (data: unknown) => ipcRenderer.invoke('approvals:create', data),
  },
  settings: {
    get: () => ipcRenderer.invoke('settings:get'),
    update: (data: unknown) => ipcRenderer.invoke('settings:update', data),
  },
  backup: {
    create: () => ipcRenderer.invoke('backup:create'),
    restore: () => ipcRenderer.invoke('backup:restore'),
  },
  dashboard: {
    stats: () => ipcRenderer.invoke('dashboard:stats'),
  },
}

contextBridge.exposeInMainWorld('dpPoster', api)

export type DpPosterAPI = typeof api
