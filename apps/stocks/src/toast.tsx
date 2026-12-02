import { useEffect, useState } from 'react';

export function Toast({ text }: { text: string }) {
  const [visible, setVisible] = useState(true);
  useEffect(() => {
    setVisible(true);
    const timer = window.setTimeout(() => setVisible(false), 3000);
    return () => window.clearTimeout(timer);
  }, [text]);
  return visible ? <div className="toast" role="status">{text}</div> : null;
}
