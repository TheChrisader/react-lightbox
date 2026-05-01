import { motion } from "framer-motion";

export interface PhotoViewSpinnerProps {
  className?: string;
}

export function PhotoViewSpinner({ className = "rlb-spinner" }: PhotoViewSpinnerProps = {}) {
  return (
    <div className={className}>
      <motion.div
        className="rlb-spinner-circle"
        animate={{ rotate: 360 }}
        transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
      />
    </div>
  );
}
