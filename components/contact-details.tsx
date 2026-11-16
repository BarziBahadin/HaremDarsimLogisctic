import { company, type CompanyIdentity } from "@/lib/site-config";
import { contactActions } from "@/lib/contact-actions";
import type { UiMessages } from "@/lib/translations/en";

export function ContactDetails({
  identity = company,
  ui,
}: {
  identity?: CompanyIdentity;
  ui: Pick<UiMessages, "contactLabels" | "contactPending">;
}) {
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
            ) : (
              <address dir="auto">{value}</address>
            )}
          </div>
        ))
      )}
    </div>
  );
}
