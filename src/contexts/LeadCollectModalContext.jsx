"use client";
import React, { createContext, useContext, useState } from "react";
import LeadCollectModal from "@/components/LeadCollectModal";

const LeadCollectModalContext = createContext(null);

export const LeadCollectModalProvider = ({ children }) => {
  const [modalState, setModalState] = useState({
    isOpen: false,
    config: null,
    trackingData: null,
  });

  const openModal = (config, trackingData) => {
    setModalState({
      isOpen: true,
      config,
      trackingData,
    });
  };

  const closeModal = () => {
    setModalState({
      isOpen: false,
      config: null,
      trackingData: null,
    });
  };

  return (
    <LeadCollectModalContext.Provider value={{ openModal, closeModal }}>
      {children}
      {modalState.isOpen && (
        <LeadCollectModal
          key={`${modalState.config?.modalConfig?.title || 'modal'}-${modalState.trackingData?.ctaId || 'default'}-${Date.now()}`}
          config={modalState.config}
          trackingData={modalState.trackingData}
          onClose={closeModal}
        />
      )}
    </LeadCollectModalContext.Provider>
  );
};

export const useLeadCollectModal = () => {
  const context = useContext(LeadCollectModalContext);
  if (!context) {
    throw new Error("useLeadCollectModal must be used within LeadCollectModalProvider");
  }
  return context;
};
