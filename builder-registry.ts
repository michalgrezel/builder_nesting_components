"use client";
import type { RegisteredComponent } from "@builder.io/sdk-react";
import Counter from "./components/Counter/Counter";
import { Container } from "./components/Container/Container";

export const CUSTOM_COMPONENTS: RegisteredComponent[] = [
  {
    component: Counter,
    name: "Counter",
    inputs: [
      {
        name: "initialCount",
        type: "number",
      },
    ],
  },
  {
    component: Container,
    name: "Container",
    canHaveChildren: true,
    noWrap: true,
    fragment: false,
  }
];
