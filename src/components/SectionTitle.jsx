function SectionTitle({ children }) {
  return (
    <h2 className="mb-8 font-display text-[clamp(30px,3.1vw,38px)] leading-[1.1] font-bold tracking-[-0.025em]">
      {children}
    </h2>
  );
}

export default SectionTitle;
