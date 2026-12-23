// SVG imports are turned into React components by @svgr/webpack
// (see next.config.mjs). `import Logo from './x.svg'` gives a component;
// `import url from './x.svg?url'` gives the asset URL string.
declare module "*.svg" {
  import type { FC, SVGProps } from "react";
  const ReactComponent: FC<SVGProps<SVGSVGElement> & { title?: string }>;
  export default ReactComponent;
}

declare module "*.svg?url" {
  const src: string;
  export default src;
}
