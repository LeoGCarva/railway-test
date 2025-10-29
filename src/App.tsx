import { useEffect, useState } from "react";

export function App() {
  const [response, setResponse] = useState<object | null>(null);

  useEffect(() => {
    async function teste() {
      const response = await fetch("https://randomuser.me/api/");
      const data = await response.json();

      setResponse(data);
    }

    teste()
  }, []);

  return <><pre>{response ? JSON.stringify(response, null, 2) : null}</pre></>;
}
