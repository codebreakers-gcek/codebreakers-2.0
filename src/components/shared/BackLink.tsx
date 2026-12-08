"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft } from "lucide-react";

interface BackLinkProps {
  href?: string;
  label?: string;
  back?: boolean;
}

const BACK_LINK_CLS =
  "mb-4 inline-flex cursor-pointer items-center gap-1.5 border-0 bg-transparent p-0 font-inherit text-[0.875rem] font-medium text-primary no-underline transition-colors duration-150 hover:text-primary-hover hover:underline focus-visible:outline-1 focus-visible:outline-primary focus-visible:outline-offset-2";

export default function BackLink({
  href,
  label = "Go Back",
  back = false,
}: BackLinkProps) {
  const router = useRouter();

  if (back || !href) {
    return (
      <button
        type="button"
        onClick={() => router.back()}
        className={BACK_LINK_CLS}
      >
        <ArrowLeft size={16} />
        {label}
      </button>
    );
  }

  return (
    <Link href={href} className={BACK_LINK_CLS}>
      <ArrowLeft size={16} />
      {label}
    </Link>
  );
}
