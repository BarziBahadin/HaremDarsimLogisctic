"use client";
import { company, type CompanyIdentity } from "@/lib/site-config";
import { contactActions } from "@/lib/contact-actions";
import { useLocale } from "./locale";

export function ContactDetails({
  identity = company,
}: {
  identity?: CompanyIdentity;
}) {
  const { ui } = useLocale();
  const actions = contactActions(identity).filter((action) => action.value);
  return (
    <div className="contact-details" id="contact-details">
      {actions.length === 0 ? (
        <p>{ui.contactPending}</p>
      ) : (
        actions.map(({ label, value, href }) => (
          <div className="contact-detail" key={label}>
            <span>
              {ui.contactLabels[label as keyof typeof ui.contactLabels]}
            </span>
            {href ? (
              <a href={href} dir="ltr">
                {value}
              </a>
            ) : label === "Address" && value ? (
              <address dir="auto">{value}</address>
            ) : (
              <span>{value || "To be confirmed"}</span>
            )}
          </div>
        ))
      )}
    </div>
  );
}
