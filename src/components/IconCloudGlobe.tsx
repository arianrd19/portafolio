import React, { useEffect, useState } from "react";
import { Cloud, fetchSimpleIcons, renderSimpleIcon } from "react-icon-cloud";

const slugs = [
  "typescript",
  "javascript",
  "react",
  "html5",
  "css3",
  "nodedotjs",
  "express",
  "nextdotjs",
  "postgresql",
  "vercel",
  "docker",
  "git",
  "github",
  "figma",
  "python",
  "fastapi",
  "flask",
  "django",
  "php",
  "laravel",
  "mysql",
  "mongodb",
  "supabase",
  "bootstrap",
  "tailwindcss",
];

const cloudProps = {
  containerProps: {
    style: {
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      width: "100%",
      paddingTop: 40,
    },
  },
  options: {
    reverse: true,
    depth: 1,
    wheelZoom: false,
    imageScale: 2,
    activeCursor: "default",
    tooltip: "native" as const,
    initial: [0.1, -0.1],
    clickToFront: 500,
    tooltipDelay: 0,
    outlineColour: "#0000",
    maxSpeed: 0.04,
    minSpeed: 0.02,
  },
};

export function IconCloudGlobe() {
  const [data, setData] = useState<any>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let cancelled = false;
    // Si el CDN de iconos no responde, mostramos la lista en texto en vez de quedarnos en "Cargando..."
    const timer = setTimeout(() => !cancelled && setFailed(true), 6000);
    fetchSimpleIcons({ slugs })
      .then((d) => {
        if (cancelled) return;
        clearTimeout(timer);
        setData(d);
      })
      .catch(() => !cancelled && setFailed(true));
    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, []);

  if (!data || failed) {
    if (!failed) return <div className="font-mono-ui text-xs text-muted-foreground">Cargando...</div>;
    return (
      <div className="flex flex-wrap justify-center gap-2 max-w-md">
        {slugs.map((s) => (
          <span
            key={s}
            className="font-mono-ui text-xs px-3 py-1.5 border border-border/60 rounded text-muted-foreground"
          >
            {s.replace("dotjs", ".js").replace("html5", "HTML").replace("css3", "CSS")}
          </span>
        ))}
      </div>
    );
  }

  const renderedIcons = Object.values(data.simpleIcons).map((icon: any) =>
    renderSimpleIcon({
      icon,
      size: 42,
      aProps: {
        href: undefined,
        target: undefined,
        rel: undefined,
        onClick: (e: any) => e.preventDefault(),
      },
    }),
  );

  return <Cloud {...cloudProps}>{renderedIcons}</Cloud>;
}
