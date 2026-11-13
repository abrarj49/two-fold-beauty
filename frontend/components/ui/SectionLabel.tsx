interface SectionLabelProps {
  text: string;
  alignment?: "left" | "center" | "right";
  light?: boolean;
}

export default function SectionLabel({
  text,
  alignment = "center",
  light = false,
}: SectionLabelProps) {
  const alignClasses = {
    left: "justify-start text-left",
    center: "justify-center text-center",
    right: "justify-end text-right",
  };

  return (
    <div className={`flex items-center gap-3 ${alignClasses[alignment]} mb-3`}>
      <span
        className={`h-[1px] w-6 sm:w-10 ${
          light ? "bg-[#C8A49F]/60" : "bg-[#C8A49F]"
        }`}
      />
      <span
        className={`text-[10px] sm:text-xs uppercase tracking-[0.3em] font-medium font-sans ${
          light ? "text-[#C8A49F]" : "text-[#4D0E13]"
        }`}
      >
        {text}
      </span>
      <span
        className={`h-[1px] w-6 sm:w-10 ${
          light ? "bg-[#C8A49F]/60" : "bg-[#C8A49F]"
        }`}
      />
    </div>
  );
}

