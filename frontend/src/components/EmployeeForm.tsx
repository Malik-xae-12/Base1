import { useState, useEffect } from "react";

interface Props {
  onSubmit: (name: string, email: string) => void;

  initialName?: string;
  initialEmail?: string;

  buttonText: string;
}

function EmployeeForm({
  onSubmit,
  initialName = "",
  initialEmail = "",
  buttonText,
}: Props) {
  const [name, setName] = useState(initialName);

  const [email, setEmail] = useState(initialEmail);

  useEffect(() => {
    setName(initialName);
    setEmail(initialEmail);
  }, [initialName, initialEmail]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    onSubmit(name, email);

    setName("");
    setEmail("");
  };

  return (
    <form onSubmit={handleSubmit}>
      <div>
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Name"
        />
      </div>

      <div>
        <input
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Email"
        />
      </div>

      <button type="submit">{buttonText}</button>
    </form>
  );
}

export default EmployeeForm;
