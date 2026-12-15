import { describe, it, expect, vi } from "vitest";
import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import IdleTimeoutModal from "../components/common/IdleTimeoutModal";

describe("Gestión de Inactividad y Sesión Segura (HU-031 / C-01)", () => {
  it("muestra el modal de aviso con los segundos restantes y opciones de acción", () => {
    const handleStay = vi.fn();
    const handleLogout = vi.fn();

    render(
      <IdleTimeoutModal
        open={true}
        secondsRemaining={45}
        onStayLoggedIn={handleStay}
        onLogoutNow={handleLogout}
      />
    );

    expect(screen.getByText("Aviso de Inactividad")).toBeDefined();
    expect(screen.getByText("45s")).toBeDefined();
    expect(screen.getByText("segundos restantes")).toBeDefined();

    const stayBtn = screen.getByText("Continuar sesión");
    fireEvent.click(stayBtn);
    expect(handleStay).toHaveBeenCalledTimes(1);

    const logoutBtn = screen.getByText("Cerrar sesión ahora");
    fireEvent.click(logoutBtn);
    expect(handleLogout).toHaveBeenCalledTimes(1);
  });

  it("no muestra el modal cuando open es false", () => {
    render(
      <IdleTimeoutModal
        open={false}
        secondsRemaining={60}
        onStayLoggedIn={() => {}}
        onLogoutNow={() => {}}
      />
    );

    expect(screen.queryByText("Aviso de Inactividad")).toBeNull();
  });
});
