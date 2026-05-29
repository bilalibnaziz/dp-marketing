import { type ClassValue, clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'
import type { PostStatus, Platform } from '../../../shared/types'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatDate(iso: string | undefined): string {
  if (!iso) return '—'
  return new Date(iso).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
}

export function formatDateTime(iso: string | undefined): string {
  if (!iso) return '—'
  return new Date(iso).toLocaleDateString('en-US', {
    month: 'short', day: 'numeric', year: 'numeric', hour: '2-digit', minute: '2-digit',
  })
}

export function statusLabel(status: PostStatus): string {
  const labels: Record<PostStatus, string> = {
    idea: 'Idea', draft: 'Draft', designed: 'Designed', internal_review: 'Internal Review',
    waiting_approval: 'Waiting Approval', approved: 'Approved', scheduled: 'Scheduled',
    posted: 'Posted', failed: 'Failed', rejected: 'Rejected', revision_needed: 'Revision Needed',
  }
  return labels[status] ?? status
}

export function statusColor(status: PostStatus): string {
  const colors: Record<PostStatus, string> = {
    idea: 'bg-[#f1f4ec] text-[#5f6c66]',
    draft: 'bg-[#f1f4ec] text-[#5f6c66]',
    designed: 'bg-blue-50 text-blue-700',
    internal_review: 'bg-purple-50 text-purple-700',
    waiting_approval: 'bg-yellow-50 text-yellow-700',
    approved: 'bg-[#e7f7dc] text-[#3f9b56]',
    scheduled: 'bg-[#e7f7dc] text-[#1f3a34]',
    posted: 'bg-[#1f3a34] text-white',
    failed: 'bg-red-50 text-red-700',
    rejected: 'bg-red-50 text-red-700',
    revision_needed: 'bg-orange-50 text-orange-700',
  }
  return colors[status] ?? 'bg-gray-100 text-gray-600'
}

export function platformLabel(platform: Platform): string {
  const labels: Record<Platform, string> = {
    facebook: 'Facebook', instagram: 'Instagram', tiktok: 'TikTok',
    linkedin: 'LinkedIn', youtube: 'YouTube', google_business: 'Google Business',
    pinterest: 'Pinterest', x: 'X (Twitter)',
  }
  return labels[platform] ?? platform
}

export function platformColor(platform: Platform): string {
  const colors: Record<Platform, string> = {
    facebook: 'bg-blue-600', instagram: 'bg-gradient-to-br from-purple-500 to-pink-500',
    tiktok: 'bg-black', linkedin: 'bg-blue-700', youtube: 'bg-red-600',
    google_business: 'bg-green-600', pinterest: 'bg-red-500', x: 'bg-black',
  }
  return colors[platform] ?? 'bg-gray-500'
}

export function truncate(str: string, len: number): string {
  return str.length > len ? str.substring(0, len) + '…' : str
}

export function fileSizeLabel(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`
}
