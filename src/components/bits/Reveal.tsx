import type { ReactNode } from "react";
import AnimatedContent from "./AnimatedContent";

interface RevealProps {
  children: ReactNode;
  delay?: number;
}

const Reveal = ({ children, delay = 0 }: RevealProps) => (
  <AnimatedContent
    distance={40}
    direction="vertical"
    config={{ tension: 170, friction: 26 }}
    initialOpacity={0}
    animateOpacity
    scale={1}
    threshold={0.12}
    delay={delay}
  >
    {children}
  </AnimatedContent>
);

export default Reveal;
