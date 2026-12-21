import Image from "next/image";
import type { Preview } from "@/lib/archive";

export const STACK_SIZE = 3;

type Props = {
  preview: Preview;
  /** Position in the list: the first few fly between the link and the full list. */
  index: number;
};

export default function ArchivePreview({ preview: { image, label }, index }: Props) {
  const flies = index < STACK_SIZE;
  const style = { viewTransitionName: flies ? `archive-preview-${index}` : undefined };

  if (!image) {
    return (
      <span
        aria-hidden="true"
        className="archive-preview grid place-items-center overflow-hidden bg-zinc-100 font-mono text-xs dark:bg-zinc-900"
        style={style}
      >
        {label}
      </span>
    );
  }

  return (
    <Image
      alt=""
      src={image}
      width={100}
      height={70}
      loading={flies ? "eager" : "lazy"}
      className="archive-preview"
      style={style}
    />
  );
}
