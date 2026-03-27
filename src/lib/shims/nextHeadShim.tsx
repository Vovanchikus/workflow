import React, { useEffect } from "react";

export default function NextHeadShim({
  children,
}: {
  children?: React.ReactNode;
}) {
  useEffect(() => {
    React.Children.forEach(children, (child) => {
      if (!React.isValidElement(child)) return;
      const type = (child as any).type;
      const props = (child as any).props || {};
      if (type === "title") {
        if (props.children) document.title = String(props.children);
      } else if (type === "meta") {
        const name = props.name || props.property;
        const content = props.content;
        if (name && content) {
          let meta = document.head.querySelector(
            `meta[name="${name}"], meta[property="${name}"]`,
          );
          if (!meta) {
            meta = document.createElement("meta");
            if (props.name) meta.setAttribute("name", props.name);
            if (props.property) meta.setAttribute("property", props.property);
            document.head.appendChild(meta);
          }
          meta.setAttribute("content", String(content));
        }
      }
    });
  }, [children]);

  return null;
}
