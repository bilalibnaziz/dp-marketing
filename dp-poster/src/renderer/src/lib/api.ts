// Type-safe access to the Electron IPC bridge exposed via preload

declare global {
  interface Window {
    dpPoster: {
      clients: {
        list: () => Promise<import('../../../shared/types').Client[]>
        get: (id: string) => Promise<import('../../../shared/types').Client | null>
        create: (data: unknown) => Promise<import('../../../shared/types').Client>
        update: (id: string, data: unknown) => Promise<import('../../../shared/types').Client | null>
        delete: (id: string) => Promise<{ success: boolean }>
      }
      posts: {
        list: (filters?: { clientId?: string; status?: string }) => Promise<import('../../../shared/types').Post[]>
        get: (id: string) => Promise<import('../../../shared/types').Post | null>
        create: (data: unknown) => Promise<import('../../../shared/types').Post>
        update: (id: string, data: unknown) => Promise<import('../../../shared/types').Post | null>
        delete: (id: string) => Promise<{ success: boolean }>
        duplicate: (id: string) => Promise<{ success: boolean; id: string }>
      }
      media: {
        list: (clientId?: string) => Promise<import('../../../shared/types').MediaAsset[]>
        upload: (params: { sourcePath: string; clientId?: string; tags?: string[] }) => Promise<import('../../../shared/types').MediaAsset>
        delete: (id: string) => Promise<{ success: boolean }>
      }
      approvals: {
        list: (postId?: string) => Promise<import('../../../shared/types').Approval[]>
        create: (data: unknown) => Promise<import('../../../shared/types').Approval>
      }
      settings: {
        get: () => Promise<import('../../../shared/types').AppSettings>
        update: (data: unknown) => Promise<{ success: boolean }>
      }
      backup: {
        create: () => Promise<{ success: boolean; cancelled?: boolean; path?: string }>
        restore: () => Promise<{ success: boolean; cancelled?: boolean }>
      }
      dashboard: {
        stats: () => Promise<import('../../../shared/types').DashboardStats>
      }
    }
  }
}

export const api = window.dpPoster
