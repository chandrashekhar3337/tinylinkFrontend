import { useParams, Link } from "react-router-dom";
import { useEffect, useState } from "react";
import api from "../api";

export default function Stats() {
  const { code } = useParams();
  const [link, setLink] = useState(null);

  useEffect(() => {
    const load = async () => {
      try {
        const res = await api.get(`/links/${code}`);
        setLink(res.data);
      } catch {
        setLink(null);
      }
    };
    load();
  }, [code]);

  if (!link)
    return (
      <div className="min-h-screen flex justify-center items-center">
        <h1 className="text-3xl font-bold">Invalid Link Code</h1>
      </div>
    );

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-100 to-pink-100 flex justify-center p-10">
      <div className="bg-white shadow-xl p-10 rounded-3xl w-full max-w-3xl">
        
        <h1 className="text-4xl font-bold mb-6">Stats for: {code}</h1>

        <p className="mb-3"><b>Target URL:</b> {link.targetUrl}</p>
        <p className="mb-3"><b>Total Clicks:</b> {link.clicks}</p>
        <p className="mb-6"><b>Last Clicked:</b> {link.lastClicked || "Never"}</p>

        <Link
          to="/"
          className="text-blue-600 underline font-semibold"
        >
          Back to Dashboard
        </Link>

      </div>
    </div>
  );
}
