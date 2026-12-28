"use client";

import { createContext, useContext, useState, ReactNode } from "react";

interface ContactContextValue {
  isOpen: boolean;
  defaultType: string;
  openContact: (type?: string) => void;
  closeContact: () => void;
}

const ContactContext = createContext<ContactContextValue>({
  isOpen: false,
  defaultType: "Full-time Role",
  openContact: () => {},
  closeContact: () => {},
});

export function ContactProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [defaultType, setDefaultType] = useState("Full-time Role");

  const openContact = (type = "Full-time Role") => {
    setDefaultType(type);
    setIsOpen(true);
  };

  const closeContact = () => setIsOpen(false);

  return (
    <ContactContext.Provider
      value={{ isOpen, defaultType, openContact, closeContact }}
    >
      {children}
    </ContactContext.Provider>
  );
}

export function useContact() {
  return useContext(ContactContext);
}
