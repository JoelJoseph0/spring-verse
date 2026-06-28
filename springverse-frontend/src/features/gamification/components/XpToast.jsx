import { useEffect } from "react";

export default function XpToast({ xp, onClose }) {

  useEffect(() => {
    const timer = setTimeout(() => {
      onClose();
    }, 2000); // auto-hide after 2 sec

    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="xp-toast">
      ⚡ +{xp} XP earned!
    </div>
  );
}