"use client";

import type { ComponentProps } from "react";
import { trackEvent, type AnalyticsEvent, type AnalyticsProps } from "@/lib/analytics";

type TrackedLinkProps = ComponentProps<"a"> & {
  event: AnalyticsEvent;
  eventProps?: AnalyticsProps;
  external?: boolean;
};

/** Link comum (<a>) que registra um evento de analytics ao ser clicado. Links externos abrem em nova aba com rel seguro. */
export function TrackedLink({ event, eventProps, external, onClick, ...props }: TrackedLinkProps) {
  return (
    <a
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      {...props}
      onClick={(e) => {
        trackEvent(event, eventProps);
        onClick?.(e);
      }}
    />
  );
}
