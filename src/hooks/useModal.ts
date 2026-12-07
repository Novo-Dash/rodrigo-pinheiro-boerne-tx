import { useBooking } from '@/nd'

export type ModalTag = 'kids' | 'adults' | 'women' | 'both' | null

// Bridge to the Novo Dash kit: the kit's open() takes an audience, not a class, so a
// kids tag opens the form on the kids classes and an adults/women tag on the adult ones.
export function useModal() {
  const { open } = useBooking()
  return {
    open: (tag?: ModalTag) =>
      tag === 'kids' ? open({ audience: 'kids' }) : tag === 'adults' || tag === 'women' ? open({ audience: 'adults' }) : open(),
  }
}
