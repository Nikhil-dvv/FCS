"use client";

import { usePathname, useRouter } from "next/navigation";
import type { AnchorHTMLAttributes, MouseEvent, ReactNode } from "react";

type TransitionDocument = Document & {
  startViewTransition?: (callback: () => void) => void;
};

type TransitionLinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  href: string;
  children: ReactNode;
};

export function TransitionLink({
  href,
  children,
  onClick,
  target,
  ...props
}: TransitionLinkProps) {
  const router = useRouter();
  const pathname = usePathname();

  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(event);

    if (
      event.defaultPrevented ||
      target === "_blank" ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey ||
      !href.startsWith("/")
    ) {
      return;
    }

    const [targetPath, targetHash] = href.split("#");
    const normalizedPath = targetPath || pathname;

    if (normalizedPath === pathname && targetHash) {
      event.preventDefault();
      window.history.pushState(null, "", href);
      document.getElementById(targetHash)?.scrollIntoView({ behavior: "smooth" });
      return;
    }

    event.preventDefault();
    const transitionDocument = document as TransitionDocument;

    if (transitionDocument.startViewTransition) {
      transitionDocument.startViewTransition(() => {
        router.push(href);
      });
      return;
    }

    router.push(href);
  };

  return (
    <a href={href} target={target} onClick={handleClick} {...props}>
      {children}
    </a>
  );
}
