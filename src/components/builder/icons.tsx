import type { LucideIcon } from 'lucide-react'
import {
  Coffee,
  Ellipsis,
  Gift,
  Home,
  Image as ImageIcon,
  MapPin,
  MessageSquare,
  QrCode,
  Receipt,
  User,
  Wallet,
} from 'lucide-react'
import type { BlockKind, MenuIcon } from '../../builder/model'

export const menuIcons: Record<MenuIcon, LucideIcon> = {
  home: Home,
  coffee: Coffee,
  qr: QrCode,
  gift: Gift,
  ellipsis: Ellipsis,
  user: User,
  wallet: Wallet,
  map: MapPin,
  receipt: Receipt,
}

export const blockIcons: Record<BlockKind, LucideIcon> = {
  loyalty: QrCode,
  banners: ImageIcon,
  places: MapPin,
  products: Coffee,
  greeting: MessageSquare,
}
