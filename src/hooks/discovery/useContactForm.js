import { useCallback } from "react";

export const contactEmail = "hello@kitchenscript.app";

export function createContactMailto({ name, email, topic, message }) {
  const subject = `KitchenScript contact: ${topic}`;
  const body = [`Name: ${name}`, `Email: ${email}`, "", message].join("\n");

  return `mailto:${contactEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export function useContactForm() {
  return useCallback((event) => {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);
    window.location.href = createContactMailto({
      name: formData.get("name").toString().trim(),
      email: formData.get("email").toString().trim(),
      topic: formData.get("topic").toString(),
      message: formData.get("message").toString().trim(),
    });
  }, []);
}
