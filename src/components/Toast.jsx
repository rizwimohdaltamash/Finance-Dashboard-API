import { useToast } from "../hooks/useToast";
import { FiCheck, FiX, FiAlertCircle, FiInfo } from "react-icons/fi";

const Toast = ({ id, message, type }) => {
  const { removeToast } = useToast();

  const colorConfig = {
    success: {
      bg: "bg-emerald-50",
      border: "border-emerald-200",
      text: "text-emerald-800",
      icon: <FiCheck className="text-emerald-600" />,
    },
    error: {
      bg: "bg-red-50",
      border: "border-red-200",
      text: "text-red-800",
      icon: <FiX className="text-red-600" />,
    },
    warning: {
      bg: "bg-amber-50",
      border: "border-amber-200",
      text: "text-amber-800",
      icon: <FiAlertCircle className="text-amber-600" />,
    },
    info: {
      bg: "bg-blue-50",
      border: "border-blue-200",
      text: "text-blue-800",
      icon: <FiInfo className="text-blue-600" />,
    },
  }[type];

  return (
    <div
      className={`${colorConfig.bg} ${colorConfig.border} ${colorConfig.text} px-5 py-4 rounded-lg shadow-lg border flex items-center gap-3 mb-3 animate-in fade-in slide-in-from-top-5 duration-300`}
      role="alert"
    >
      <span className="text-xl flex-shrink-0">{colorConfig.icon}</span>
      <span className="flex-1 text-sm font-medium">{message}</span>
      <button
        onClick={() => removeToast(id)}
        className="flex-shrink-0 text-lg hover:opacity-70 transition"
      >
        ×
      </button>
    </div>
  );
};

export const ToastContainer = () => {
  const { toasts } = useToast();

  return (
    <div className="fixed top-20 right-4 z-50 w-96 max-w-[calc(100vw-2rem)]">
      {toasts.map((toast) => (
        <Toast key={toast.id} {...toast} />
      ))}
    </div>
  );
};
