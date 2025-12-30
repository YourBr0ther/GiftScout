export type GiftBagStatus = 'draft' | 'complete'
export type WrapType = 'bag' | 'wrap'

export interface GiftItem {
  id: string
  name: string
  description: string
  price: number
  image_url: string
  buy_url: string
  retailer: string
}

export interface GiftBag {
  id: string
  user_id: string | null
  created_at: string
  updated_at: string
  status: GiftBagStatus
  recipient_name: string | null
  relationship: string | null
  interests: string[]
  budget: number | null
  wrap_type: WrapType | null
  items: GiftItem[]
  share_id: string | null
  title: string | null
}

export interface GiftBagInsert {
  user_id?: string | null
  status?: GiftBagStatus
  recipient_name?: string | null
  relationship?: string | null
  interests?: string[]
  budget?: number | null
  wrap_type?: WrapType | null
  items?: GiftItem[]
  share_id?: string | null
  title?: string | null
}

export interface GiftBagUpdate {
  status?: GiftBagStatus
  recipient_name?: string | null
  relationship?: string | null
  interests?: string[]
  budget?: number | null
  wrap_type?: WrapType | null
  items?: GiftItem[]
  share_id?: string | null
  title?: string | null
  updated_at?: string
}
