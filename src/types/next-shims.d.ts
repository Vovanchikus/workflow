declare module "next/link" {
  import * as React from "react";
  const Link: React.ComponentType<any>;
  export default Link;
}

declare module "next/head" {
  import * as React from "react";
  const Head: React.FC<any>;
  export default Head;
}

declare module "next/font/local" {
  const localFont: (opts: any) => any;
  export default localFont;
}

declare module "next/navigation" {
  export function useRouter(): any;
  export function usePathname(): string;
  export function useSearchParams(): URLSearchParams;
}
