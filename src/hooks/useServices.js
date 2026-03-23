import { useState, useCallback } from "react";
import { getServices as loadServices, saveServices as persistServices } from "../utils/storage";

export function useServices() {
  const [services, setServices] = useState(() => loadServices());

  const refresh = useCallback(() => {
    setServices(loadServices());
  }, []);

  const save = useCallback((newServices) => {
    persistServices(newServices);
    setServices(newServices);
  }, []);

  const addService = useCallback((svc) => {
    const current = loadServices();
    if (current.find((s) => s.id === svc.id)) return false;
    const updated = [...current, svc];
    persistServices(updated);
    setServices(updated);
    return true;
  }, []);

  const updateService = useCallback((svc) => {
    const current = loadServices();
    const idx = current.findIndex((s) => s.id === svc.id);
    if (idx >= 0) current[idx] = svc;
    else current.push(svc);
    persistServices(current);
    setServices(current);
  }, []);

  const deleteService = useCallback((id) => {
    const updated = loadServices().filter((s) => s.id !== id);
    persistServices(updated);
    setServices(updated);
  }, []);

  const activeServices = services.filter((s) => s.active);

  return {
    services,
    activeServices,
    save,
    addService,
    updateService,
    deleteService,
    refresh,
  };
}
