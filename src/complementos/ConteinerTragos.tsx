import type { ReactNode } from 'react';

interface ConteinerTragosProps {
  children: ReactNode;
}

const ConteinerTragos = ({ children }: ConteinerTragosProps) => (
  <ul className="grilla-tragos">{children}</ul>
);

export default ConteinerTragos;
