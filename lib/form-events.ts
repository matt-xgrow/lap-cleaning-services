import { trackGaEvent } from "./ga-events";

export function trackFormStart(formName: string) {
  trackGaEvent("form_start", { form_name: formName });
}

export function trackFormStep(formName: string, step: number, stepName: string) {
  trackGaEvent("form_step", {
    form_name: formName,
    form_step: String(step),
    step_name: stepName,
  });
}
