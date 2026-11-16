import type { CompanyIdentity } from "./site-config";

export function contactActions(identity: CompanyIdentity) {
  return [
    {
      label: "Email",
      value: identity.email,
      href: identity.email ? `mailto:${identity.email}` : null,
    },
    {
      label: "IraqPhone",
      value: identity.phones.iraq,
      href: identity.phones.iraq
        ? `tel:${identity.phones.iraq.replace(/[^+\d]/g, "")}`
        : null,
    },
    {
      label: "TurkiyePhone",
      value: identity.phones.turkiye,
      href: identity.phones.turkiye
        ? `tel:${identity.phones.turkiye.replace(/[^+\d]/g, "")}`
        : null,
    },
    {
      label: "WhatsApp",
      value: identity.whatsapp,
      href: identity.whatsapp
        ? `https://wa.me/${identity.whatsapp.replace(/\D/g, "")}`
        : null,
    },
    { label: "Address", value: identity.address, href: null },
  ];
}
