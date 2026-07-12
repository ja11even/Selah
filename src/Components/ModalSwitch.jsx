import ReactModal from "react-modal";
import LogInModal from "./LogInModal";
import SignUpModal from "./SignUpModal";
import { useEffect } from "react";

export default function ModalSwitch({
  isOpen,
  onClose,
  authMode,
  setAuthMode,
}) {

  useEffect(()=>{
    function handleKeyDown(e){
      if(e.key === "Escape") onClose();
    }
    if(isOpen) window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose])


  return (
    <ReactModal
      isOpen={isOpen}
      onRequestClose={onClose}
      shouldCloseOnOverlayClick={true}
      onOverlayClick={onClose}
      overlayClassName="ReactModal__Overlay"
      className="ReactModal__Content"
    >
      {authMode === "login" ? (
        <LogInModal
        switchToSignup={() => setAuthMode("signup")}
        onClose={onClose}
        />
      ) : (
        <SignUpModal
        switchToLogin={() => setAuthMode("login")}
        onClose={onClose}
        />
      )}
    </ReactModal>
  );
}
