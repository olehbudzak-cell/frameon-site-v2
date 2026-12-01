import { createElement, type ComponentProps } from "react";
import NextLink from "next/link";
import { createNavigation } from "next-intl/navigation";
import { routing } from "./routing";

const nav = createNavigation(routing);

export const { redirect, usePathname, useRouter, getPathname } = nav;

type LinkProps = ComponentProps<typeof nav.Link>;

/**
 * next-intl adds an "/en" prefix whenever `locale` is passed, even for the default locale,
 * and "/en/..." then redirects to the clean URL. English pages live at the unprefixed path,
 * so links that target English are rendered as plain links to the clean URL.
 */
export function Link(props: LinkProps) {
  if (props.locale === routing.defaultLocale && typeof props.href === "string") {
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const { locale, ...rest } = props;
    return createElement(NextLink, rest as ComponentProps<typeof NextLink>);
  }
  return createElement(nav.Link, props);
}
