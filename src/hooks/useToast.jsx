import { useCallback } from "react";
import { toast as toastify } from "react-toastify";

export function useToast() {
  const toast = useCallback(({ title, description, variant, ...props }) => {
    const content = (
      <div>
        {title && <div className="font-bold">{title}</div>}
        {description && <div className="text-sm">{description}</div>}
      </div>
    );

    const options = {
      ...props,
    };

    switch (variant) {
      case "success":
        return toastify.success(content, options);
      case "destructive":
      case "error":
        return toastify.error(content, options);
      case "warning":
        return toastify.warning(content, options);
      case "info":
        return toastify.info(content, options);
      default:
        return toastify(content, options);
    }
  }, []);

  const dismiss = useCallback((toastId) => {
    toastify.dismiss(toastId);
  }, []);

  return {
    toast,
    dismiss,
  };
}

export const toast = ({ title, description, variant, ...props }) => {
  const content = (
    <div>
      {title && <div className="font-bold">{title}</div>}
      {description && <div className="text-sm">{description}</div>}
    </div>
  );

  const options = { ...props };

  switch (variant) {
    case "success":
      return toastify.success(content, options);
    case "destructive":
    case "error":
      return toastify.error(content, options);
    case "warning":
      return toastify.warning(content, options);
    case "info":
      return toastify.info(content, options);
    default:
      return toastify(content, options);
  }
};
