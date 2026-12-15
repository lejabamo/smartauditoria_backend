import { describe, it, expect, vi } from "vitest";
import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import RouteErrorBoundary from "./RouteErrorBoundary";

const BuggyComponent = ({ shouldThrow }: { shouldThrow: boolean }) => {
  if (shouldThrow) {
    throw new Error("Simulated component failure in route");
  }
  return <div>Componente Operativo</div>;
};

describe("RouteErrorBoundary (HU-033)", () => {
  it("renderiza los hijos normalmente cuando no hay error", () => {
    render(
      <RouteErrorBoundary>
        <BuggyComponent shouldThrow={false} />
      </RouteErrorBoundary>
    );

    expect(screen.getByText("Componente Operativo")).toBeDefined();
  });

  it("captura excepciones en vistas hijas sin romper la aplicación y muestra opciones de recuperación", () => {
    // Silenciar console.error para la prueba esperada
    const spy = vi.spyOn(console, "error").mockImplementation(() => {});

    render(
      <RouteErrorBoundary>
        <BuggyComponent shouldThrow={true} />
      </RouteErrorBoundary>
    );

    expect(screen.getByText("Atención requerida en la vista actual")).toBeDefined();
    expect(screen.getByText("Simulated component failure in route")).toBeDefined();
    expect(screen.getByText("Reintentar vista")).toBeDefined();
    expect(screen.getByText("Ir al Dashboard")).toBeDefined();

    spy.mockRestore();
  });
});
