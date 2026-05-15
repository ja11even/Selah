import ReactModal from "react-modal";
import LogInModal from "./LogInModal";
import SignUpModal from "./SignUpModal";

export default function ModalSwitch({
  isOpen,
  onClose,
  authMode,
  setAuthMode,
}) {
  return (
    <ReactModal
      isOpen={isOpen}
      shouldCloseOnOverlayClick={true}
      onRequestClose={onClose}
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
