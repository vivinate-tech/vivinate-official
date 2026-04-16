import { SiGoogle, SiNvidia } from "react-icons/si";
import { FaAmazon, FaMicrosoft } from "react-icons/fa";

export default function TrustBar() {
  const texts = [
    "Mobile & Web Application",
    "Cloud Architecture",
    "Innovative Development",
    "UI/UX Design",
    "eCommerce",
    "Social Media",
    "Smart Solutions & Integrations"
  ];

  const icons = [
    <SiGoogle className="w-5 h-5" />,
    <FaAmazon className="w-5 h-5" />,
    <FaMicrosoft className="w-4 h-4" />,
    <SiNvidia className="w-5 h-5" />,
    <div className="font-bold text-lg tracking-tighter uppercase font-sans">Oracle</div>,
    <div className="font-extrabold text-lg tracking-widest uppercase font-sans">IBM</div>,
    <span className="text-[var(--color-cyan-neon)] text-lg">•</span> // Loop wrap connector
  ];

  return (
    <div className="relative border-y border-[var(--color-glass-border)] bg-[var(--color-midnight)] overflow-hidden flex whitespace-nowrap glow-indigo my-20">
      <div className="animate-ticker flex space-x-12 py-5 items-center">
        {[...Array(6)].map((_, groupIdx) => (
          <div key={groupIdx} className="flex space-x-12 items-center text-[15px] font-syne font-medium tracking-wider text-gray-300">
            {texts.map((text, i) => (
              <div key={i} className="flex items-center space-x-12">
                <span className="uppercase">{text}</span>
                <span className="text-gray-500 opacity-70 transition-opacity flex items-center justify-center">
                  {icons[i]}
                </span>
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
