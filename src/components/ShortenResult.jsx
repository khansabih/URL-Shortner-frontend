import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function ShortenResult({ data }){
    const [copied, setCopied] = useState(false);
    const navigate = useNavigate();

    const handleCopy = async()=>{
        await navigator.clipboard.writeText(data.shortUrl);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    }

    return(
        <div className="result-card">
            <p className="result-label">Your shortened URL:</p>
            <div className="result-url-row">
                <a
                    href={data.shortUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="short-url"
                >
                    {data.shortUrl}
                </a>
                <button onClick={handleCopy} className="copy-btn">
                {
                    copied ? 'Copied!' : 'Copy'
                }   
                </button>
            </div>
            <p className="original-url">Original: {data.longUrl}</p>
            <button
                onClick={() => navigate(`/analytics/${data.shortCode}`)}
                className="analytics-link"
            >
                View Analytics
            </button>
        </div>
    )
}