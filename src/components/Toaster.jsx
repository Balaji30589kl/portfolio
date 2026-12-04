import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check } from 'lucide-react';

const Toaster = () => {
  const [msg, setMsg] = useState(null);

  useEffect(() => {
    let t;
    const onToast = (e) => {
      setMsg({ text: e.detail, id: Date.now() });
      clearTimeout(t);
      t = setTimeout(() => setMsg(null), 2200);
    };
    window.addEventListener('app:toast', onToast);
    return () => { window.removeEventListener('app:toast', onToast); clearTimeout(t); };
  }, []);

  const Box = motion.div;
  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-6 z-[70] flex justify-center px-4" role="status" aria-live="polite">
      <AnimatePresence>
        {msg && (
          <Box
            key={msg.id}
            initial={{ opacity: 0, y: 12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="flex items-center gap-2 rounded-full bg-ink px-4 py-2.5 text-sm text-bg shadow-lg"
          >
            <Check size={14} className="text-accent" /> {msg.text}
          </Box>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Toaster;
