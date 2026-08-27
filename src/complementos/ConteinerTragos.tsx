import type { ReactNode } from 'react';

interface ConteinerTragosProps {
  children: ReactNode;
}

const ConteinerTragos = ({ children }: ConteinerTragosProps) => (
  <div className="d-flex flex-wrap justify-content-evenly">{children}</div>
);

export default ConteinerTragos;
