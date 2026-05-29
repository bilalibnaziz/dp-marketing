export type Platform =
  | 'facebook'
  | 'instagram'
  | 'tiktok'
  | 'linkedin'
  | 'youtube'
  | 'google_business'
  | 'pinterest'
  | 'x'

export type PostStatus =
  | 'idea'
  | 'draft'
  | 'designed'
  | 'internal_review'
  | 'waiting_approval'
  | 'approved'
  | 'scheduled'
  | 'posted'
  | 'failed'
  | 'rejected'
  | 'revision_needed'

export type PostType =
  | 'image'
  | 'carousel'
  | 'reel'
  | 'story'
  | 'short_video'
  | 'text'
  | 'blog_share'
  | 'offer'
  | 'festival'
  | 'product'
  | 'testimonial'

export interface Client {
  id: string
  name: string
  brandName: string
  category?: string
  logoUrl?: string
  primaryColor?: string
  secondaryColor?: string
  website?: string
  facebookUrl?: string
  instagramUrl?: string
  tiktokUrl?: string
  linkedinUrl?: string
  youtubeUrl?: string
  googleBusinessUrl?: string
  contactPerson?: string
  whatsapp?: string
  email?: string
  packageType?: string
  monthlyPostQuantity?: number
  monthlyRetainer?: number
  notes?: string
  createdAt: string
  updatedAt: string
}

export interface Post {
  id: string
  clientId: string
  clientName?: string
  title: string
  caption: string
  hashtags?: string
  firstComment?: string
  platforms: Platform[]
  mediaIds: string[]
  postType: PostType
  status: PostStatus
  scheduledAt?: string
  publishedAt?: string
  campaignId?: string
  assignedTo?: string
  internalNotes?: string
  clientNotes?: string
  createdAt: string
  updatedAt: string
}

export interface MediaAsset {
  id: string
  clientId?: string
  fileName: string
  fileType: 'image' | 'video' | 'pdf' | 'other'
  filePath: string
  thumbnailPath?: string
  size: number
  tags?: string[]
  createdAt: string
}

export interface Approval {
  id: string
  postId: string
  reviewerName: string
  reviewerRole: 'internal' | 'client'
  status: 'approved' | 'rejected' | 'revision_needed' | 'comment'
  comment?: string
  createdAt: string
}

export interface Campaign {
  id: string
  clientId: string
  name: string
  description?: string
  startDate?: string
  endDate?: string
  createdAt: string
}

export interface AppSettings {
  agencyName: string
  agencyEmail?: string
  agencyPhone?: string
  timezone: string
  defaultHashtags?: string
  autoBackup: boolean
  backupPath?: string
}

export interface DashboardStats {
  totalClients: number
  scheduledThisWeek: number
  pendingApproval: number
  drafts: number
  readyToPost: number
  postedThisMonth: number
}
