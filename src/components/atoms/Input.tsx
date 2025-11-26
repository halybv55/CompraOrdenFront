type Props = {
  label: string;
  name: string;
  value: string | number;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
};

export const Input = ({ label, name, value, onChange }: Props) => (
  <div className="field">
    <label>{label}</label>
    <input name={name} value={value} onChange={onChange} />
  </div>
);
