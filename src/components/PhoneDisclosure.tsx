import { useId, useState, type ReactNode } from "react";

// Keeps long lists folded on phones; from 640px up the content is always
// shown. The content stays in the HTML, and .phone-fold (index.css) shows it
// on phones without JavaScript.
type Props = { showLabel: string; hideLabel: string; about?: string; children: ReactNode };

const PhoneDisclosure = ({ showLabel, hideLabel, about, children }: Props) => {
  const [open, setOpen] = useState(false);
  const id = useId();
  const label = open ? hideLabel : showLabel;

  return (
    <>
      <button
        type="button"
        aria-expanded={open}
        aria-controls={id}
        aria-label={about && `${label}: ${about}`}
        onClick={() => setOpen(!open)}
        className="phone-fold-toggle text-link min-h-11 text-left sm:hidden"
      >
        {label}
      </button>
      <div id={id} className={open ? undefined : "phone-fold"}>
        {children}
      </div>
    </>
  );
};

export default PhoneDisclosure;
