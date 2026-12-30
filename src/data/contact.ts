export interface ContactDetail {
  label: string
  value: string
  url?: string
  external?: boolean
  ariaLabel?: string
}

export const contactDetails: ContactDetail[] = [
  {
    label: "Email",
    value: "ahdevworker03@gmail.com",
    url: "mailto:ahdevworker03@gmail.com",
  },
  {
    label: "Phone",
    value: "+961 71 819 509",
    url: "https://wa.me/96171819509",
    external: true,
    ariaLabel: "WhatsApp +961 71 819 509",
  },
  {
    label: "Location",
    value: "Tripoli, Lebanon",
  },
]
