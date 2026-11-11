import type { Localized } from '../i18n/ui'

/**
 * Your current job. Shown in the hero, in About, and at the top of Experience.
 */
export const currentJob: {
  role: Localized
  org: string
  location?: Localized
  period: Localized
  description: Localized[]
} = {
  role: { en: 'IT Assistant at Main Office', fil: 'IT Assistant sa Pangunahing Opisina' },
  org: 'PVDCI Coop',
  period: { en: 'Nov 2025 – Present', fil: 'Nob 2025 – Kasalukuyan' },
  description: [
    {
      en: 'Lead developer for core cooperative platforms — LinkCoop (linkcoop.site — Cable Internet & Billing Management System), Hulamverde (Loan Management & Billing System), and PVDCI IP Tracker (Subscriber & Modem NOC) — alongside maintaining and updating the official PVDCI website.',
      fil: 'Lead developer para sa mga pangunahing sistema ng kooperatiba — LinkCoop (linkcoop.site — Cable Internet & Billing Management System), Hulamverde (Loan Management & Billing System), at PVDCI IP Tracker (Subscriber & Modem NOC) — kasabay ng pagpapaunlad at pagpapanatili ng opisyal na PVDCI website.',
    },
    {
      en: 'Engineered automated workflows for subscriber billing, loan amortization schedules, and interest computation, while consolidating, validating, and submitting monthly credit data reports to the Credit Information Corporation (CIC).',
      fil: 'Nagdisenyo ng automated workflows para sa subscriber billing, loan amortization schedules, at interest computation, habang nagko-consolidate, nagba-validate, at nagsusumite ng buwanang ulat sa Credit Information Corporation (CIC).',
    },
    {
      en: 'Administers computer networks, internet connectivity, hardware, and authorized software across the main, branch, and satellite offices — conducting preventive maintenance, troubleshooting, technical documentation, and data security enforcement.',
      fil: ' Nangangasiwa sa computer networks, internet connection, hardware, at software sa main, branch, at satellite offices — nagsasagawa ng preventive maintenance, troubleshooting, technical documentation, at proteksyon ng datos ng kooperatiba.',
    },
    {
      en: 'Develops cooperative ID layouts, multimedia presentations, and digital marketing collaterals to support PVDCI products, services, and membership information campaigns.',
      fil: 'Gumagawa ng disenyo ng ID, multimedia presentations, at digital marketing collaterals para sa mga produkto, serbisyo, at membership campaign ng PVDCI.',
    },
  ],
}
