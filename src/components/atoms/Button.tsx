type Props = {
  label: string;
  onClick?: () => void;
  type?: "button" | "submit";
};

export const Button = ({ label, onClick, type = "button" }: Props) => (
  <button onClick={onClick} type={type} className="btn">
    {label}
  </button>
);
