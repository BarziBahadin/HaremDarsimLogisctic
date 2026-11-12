import type { CompanyIdentity } from "./site-config";

export function contactActions(identity: CompanyIdentity) {
  return [
    {
      label: "Email",
      value: identity.email,
      href: identity.email ? `mailto:${identity.email}` : null,
    },
    {
      label: "Phone",
      value: identity.phone,
      href: identity.phone
        ? `tel:${identity.phone.replace(/[^+\d]/g, "")}`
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
