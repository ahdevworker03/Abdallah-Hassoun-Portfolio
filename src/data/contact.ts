export interface ContactDetail {
  label: string
  value: string
  url?: string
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
    url: "tel:+96171819509",
  },
  {
    label: "Location",
    value: "Tripoli, Lebanon",
  },
]
