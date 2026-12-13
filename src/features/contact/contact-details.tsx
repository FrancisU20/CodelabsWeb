import { CONTACT_EMAIL, CONTACT_LEGAL_EMAIL, CONTACT_PHONE_DISPLAY, CONTACT_SUPPORT_EMAIL, EMAIL_LINK, PHONE_LINK } from "@/config/contact";
import { SITE_OFFICE } from "@/config/site";
import type { Messages } from "@/i18n/messages/messages";

const LINK_CLASS = "underline decoration-line underline-offset-4 transition-colors hover:text-brand hover:decoration-brand";

const ContactDetails = ({ copy }: { copy: Messages["contact"] }) => {
  const channels = [
    { label: copy.emailLabel, value: CONTACT_EMAIL, href: EMAIL_LINK },
    { label: copy.supportEmailLabel, value: CONTACT_SUPPORT_EMAIL, href: `mailto:${CONTACT_SUPPORT_EMAIL}` },
    { label: copy.legalEmailLabel, value: CONTACT_LEGAL_EMAIL, href: `mailto:${CONTACT_LEGAL_EMAIL}` },
    { label: copy.phoneLabel, value: CONTACT_PHONE_DISPLAY, href: PHONE_LINK },
    { label: copy.officeLabel, value: SITE_OFFICE, href: undefined },
  ];

  return (
    <dl className="m-0 flex flex-col gap-5">
      {channels.map((channel) => (
        <div key={channel.label} className="flex flex-col gap-0.5">
          <dt className="text-md font-medium text-dim">{channel.label}</dt>
          <dd className="m-0 text-lg">
            {channel.href ? (
              <a href={channel.href} className={LINK_CLASS}>
                {channel.value}
              </a>
            ) : (
              channel.value
            )}
          </dd>
        </div>
      ))}
    </dl>
  );
};

export default ContactDetails;
