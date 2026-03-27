import React from "react";
import { Link as RouterLink } from "react-router-dom";

type Props = React.ComponentProps<typeof RouterLink> & {
  href?: string;
  children?: React.ReactNode;
};

export default function NextLinkShim({ href, children, ...rest }: Props) {
  const to: any = href ?? (rest as any).to ?? "/";
  return (
    <RouterLink to={to} {...(rest as any)}>
      {children}
    </RouterLink>
  );
}
