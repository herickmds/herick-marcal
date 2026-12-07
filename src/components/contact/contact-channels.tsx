import { Mail, MapPin } from "lucide-react";
import { profile } from "@/data/profile";
import { TrackedLink } from "@/components/ui/tracked-link";
import { GithubIcon, LinkedinIcon, WhatsappIcon } from "@/components/ui/brand-icons";

const linkClass =
  "group flex items-center gap-4 rounded-lg border border-graphite-800 bg-graphite-900/60 p-4 transition-colors hover:border-emerald-500/50 hover:bg-graphite-900";

function ChannelBody({ label, value, icon }: { label: string; value: string; icon: React.ReactNode }) {
  return (
    <>
      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-graphite-800 text-emerald-400">
        {icon}
      </span>
      <span className="min-w-0">
        <span className="block text-sm text-graphite-400">{label}</span>
        <span className="block truncate text-sm text-graphite-100 group-hover:text-white">{value}</span>
      </span>
    </>
  );
}

export function ContactChannels({ source }: { source: string }) {
  const { contact } = profile;
  return (
    <ul className="grid gap-3">
      <li>
        <TrackedLink event="email_click" eventProps={{ source }} href={`mailto:${contact.email}`} className={linkClass}>
          <ChannelBody label="E-mail" value={contact.email} icon={<Mail className="h-5 w-5" aria-hidden="true" />} />
        </TrackedLink>
      </li>
      <li>
        <TrackedLink
          event="whatsapp_click"
          eventProps={{ source }}
          href={contact.whatsappUrl}
          external
          className={linkClass}
        >
          <ChannelBody label="WhatsApp" value={contact.whatsappDisplay} icon={<WhatsappIcon className="h-5 w-5" />} />
        </TrackedLink>
      </li>
      <li>
        <TrackedLink event="linkedin_click" eventProps={{ source }} href={contact.linkedinUrl} external className={linkClass}>
          <ChannelBody label="LinkedIn" value="Herick Marçal dos Santos" icon={<LinkedinIcon className="h-5 w-5" />} />
        </TrackedLink>
      </li>
      <li>
        <TrackedLink event="github_click" eventProps={{ source }} href={contact.githubUrl} external className={linkClass}>
          <ChannelBody label="GitHub" value={`@${contact.githubUser}`} icon={<GithubIcon className="h-5 w-5" />} />
        </TrackedLink>
      </li>
      <li className="flex items-center gap-4 p-4">
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-graphite-800 text-emerald-400">
          <MapPin className="h-5 w-5" aria-hidden="true" />
        </span>
        <span>
          <span className="block text-sm text-graphite-400">Localização</span>
          <span className="block text-sm text-graphite-100">{profile.location}</span>
        </span>
      </li>
    </ul>
  );
}
