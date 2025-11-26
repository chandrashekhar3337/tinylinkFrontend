import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../api";

export default function Dashboard() {
  const [links, setLinks] = useState([]);
  const [targetUrl, setTargetUrl] = useState("");
  const [code, setCode] = useState("");
  const [loading, setLoading] = useState(false);

  // Load all links
  async function loadLinks() {
    const res = await api.get("/links");
    setLinks(res.data);
  }

  useEffect(() => {
    (async () => {
      const res = await api.get("/links");
      setLinks(res.data);
    })();
  }, []);

  // Create Short Link
  const createLink = async (e) => {
    e.preventDefault();

    if (!targetUrl.trim() || !code.trim()) {
      alert("URL and Code required");
      return;
    }

    if (!/^[A-Za-z0-9]{6,8}$/.test(code)) {
      alert("Short code must be 6–8 characters");
      return;
    }

    setLoading(true);

    try {
      await api.post("/links", { code: code.trim(), targetUrl });
      setCode("");
      setTargetUrl("");
      loadLinks();
    } catch (err) {
      alert(err?.response?.data?.error || "Failed");
    }

    setLoading(false);
  };

  const deleteLink = async (short) => {
    await api.delete(`/links/${short}`);
    loadLinks();
  };

  return (
    
    <div className="min-h-screen w-full bg-gradient-to-br from-blue-100 to-pink-100 flex justify-center py-20 px-6">

      <div className="w-full max-w-6xl bg-white shadow-2xl rounded-3xl p-12 border border-gray-200">

        {/* HEADER */}
        <h1 className="text-4xl md:text-5xl font-extrabold text-center text-gray-900 mb-12 tracking-wide">
          TinyLink Dashboard
        </h1>

        {/* FORM CARD */}
        <div className="bg-gray-50 p-8 rounded-2xl shadow-lg mb-12 border border-gray-200">
          <h2 className="text-2xl font-semibold text-gray-800 mb-6">Create New Short Link</h2>

          <form 
            onSubmit={createLink}
            className="grid grid-cols-1 md:grid-cols-3 gap-6"
          >
            <input
              className="p-4 rounded-xl border border-gray-300 text-lg shadow focus:ring-2 focus:ring-blue-400 outline-none"
              placeholder="Enter Long URL"
              value={targetUrl}
              onChange={(e) => setTargetUrl(e.target.value)}
            />

            <input
              className="p-4 rounded-xl border border-gray-300 text-lg shadow focus:ring-2 focus:ring-blue-400 outline-none"
              placeholder="Short Code (6–8 chars)"
              value={code}
              onChange={(e) => setCode(e.target.value)}
            />

            <button
              type="submit"
              disabled={loading}
              className="p-4 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold text-lg shadow active:scale-95 transition"
            >
              {loading ? "Adding..." : "Add Link"}
            </button>
          </form>
        </div>

        {/* TABLE */}
        <div className="bg-white rounded-2xl border border-gray-300 shadow-xl overflow-hidden">
          <table className="w-full border-collapse text-left">
            <thead className="bg-blue-50 text-gray-700 text-lg">
              <tr>
                <th className="p-4 text-center font-semibold border-b">Code</th>
                <th className="p-4 text-center font-semibold border-b">URL</th>
                <th className="p-4 text-center font-semibold border-b">Clicks</th>
                <th className="p-4 text-center font-semibold border-b">Actions</th>
              </tr>
            </thead>

            <tbody className="text-gray-800 text-lg">
              {links.length === 0 ? (
                <tr>
                  <td colSpan="4" className="p-6 text-center text-gray-500">
                    No links yet — add one!
                  </td>
                </tr>
              ) : (
                links.map((link) => (
                  <tr 
                    key={link.code}
                    className="border-b hover:bg-blue-50 transition"
                  >
                    <td className="p-4 text-center font-bold">{link.code}</td>

                    <td className="p-4 text-center">
                      <a 
                        href={link.targetUrl} 
                        target="_blank"
                        className="text-blue-700 underline hover:text-blue-900"
                      >
                        {link.targetUrl}
                      </a>
                    </td>

                    <td className="p-4 text-center font-semibold">{link.clicks}</td>

                    <td className="p-4 flex justify-center gap-3">

                      <Link
                        to={`/code/${link.code}`}
                        className="px-4 py-2 bg-green-600 text-white rounded-lg shadow hover:bg-green-700"
                      >
                        View
                      </Link>

                      <a
                        href={`https://tinylinkbackend-tra4.onrender.com/r/${link.code}`}
                        target="_blank"
                        className="px-4 py-2 bg-blue-600 text-white rounded-lg shadow hover:bg-blue-700"
                      >
                        Open
                      </a>

                      <button
                        onClick={() => deleteLink(link.code)}
                        className="px-4 py-2 bg-red-600 text-white rounded-lg shadow hover:bg-red-700"
                      >
                        Delete
                      </button>

                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

      </div>
    </div>
  );
}
