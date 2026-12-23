import { useId } from "react";
import type { ExternalLink } from "@/data/portfolio";
import ExternalLinks from "@/components/portfolio/ExternalLinks";
import Modal from "@/components/portfolio/Modal";

type Props = {
  title: string;
  subtitle: string;
  links: ExternalLink[];
  onClose: () => void;
};

/** Card of a team with links to its pages. */
export default function TeamModal({ title, subtitle, links, onClose }: Props) {
  const titleId = useId();

  return (
    <Modal labelledBy={titleId} onClose={onClose} className="w-full max-w-md overflow-y-auto">
      <div className="px-6 pt-5 pr-12 pb-6 font-mono text-sm">
        <h2 id={titleId} className="text-zinc-900 dark:text-zinc-100">
          {title}
        </h2>
        <p className="mt-1 text-zinc-600 dark:text-zinc-400">{subtitle}</p>
        <ExternalLinks links={links} size="md" className="mt-5" />
      </div>
    </Modal>
  );
}
