// components/Button.tsx
"use client";

import Link from "next/link";
import type {
  AnchorHTMLAttributes,
  ButtonHTMLAttributes,
  ReactNode,
} from "react";

type Variant = "primary" | "secondary" | "outline";

type LinkProps = {
  href: string;
  variant?: Variant;
  className?: string;
  children?: ReactNode;
} & Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href" | "className">;

type BtnProps = {
  variant?: Variant;
  className?: string;
  children?: ReactNode;
} & Omit<ButtonHTMLAttributes<HTMLButtonElement>, "className">;

type Props = LinkProps | BtnProps;

function isLinkProps(p: Props): p is LinkProps {
  return "href" in p && typeof (p as any).href === "string";
}

const base =
  "inline-flex items-center justify-center rounded-xl px-4 py-2 text-sm font-medium transition duration-200 " +
  "focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2";

const styles: Record<Variant, string> = {
  primary:
    "text-white bg-gradient-to-r from-cyan-500 to-violet-500 " +
    "hover:from-cyan-400 hover:to-violet-400 shadow-md hover:shadow-lg " +
    "hover:-translate-y-0.5 active:translate-y-0 focus-visible:ring-cyan-300",
  secondary:
    "text-cyan-700 bg-white border border-cyan-200 " +
    "hover:bg-cyan-50 hover:-translate-y-0.5 active:translate-y-0 focus-visible:ring-cyan-300",
  outline:
    "text-white border border-white/60 hover:bg-white/10 focus-visible:ring-white",
};

const disabledCls = "disabled:opacity-60 disabled:cursor-not-allowed";

export default function Button(props: Props) {
  // tipăm explicit varianta (fără any)
  const variant: Variant = props.variant ?? "primary";
  const cls = [base, styles[variant], disabledCls, props.className ?? ""]
    .join(" ")
    .trim();

  if (isLinkProps(props)) {
    const { href, children, className, variant: _v, ...rest } = props;
    return (
      <Link href={href} className={cls} {...rest}>
        {children}
      </Link>
    );
  }

  const { children, className, variant: _v, ...rest } = props as BtnProps;
  return (
    <button className={cls} {...rest}>
      {children}
    </button>
  );
}
