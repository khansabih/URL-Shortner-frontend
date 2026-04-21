import { useState } from "react";
import { shortenUrl } from '../api/urlApi';
import ShortenResult from './ShortenResult';

export default function ShortenForm(){
    const [longUrl, setLongUrl] = useState('');
    const [result, setResult] = useState(null);
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const handleSubmit = async(e) => {
        e.preventDefault();
        setError('');
        setResult(null);
        setLoading(true);
        try{
            const data = await shortenUrl(longUrl);
            setResult(data);
            setLongUrl('');
        }catch(e){
            setError(
                e.response?.data?.error || 'Something went wrong. Is the API running?'
            );
        }finally{
            setLoading(false);
        }
    }

    return (
        <div className="shorten-form-container">
            <form onSubmit={handleSubmit} className="shorten-form">
                <input
                    type="text"
                    value={longUrl}
                    onChange={(e) => setLongUrl(e.target.value)}
                    placeholder="Paste a long URL here..."
                    className="url-input"
                    required
                />
                <button type="submit" disabled={loading} className="shorten-btn">
                    {loading ? 'Shortening...' : 'Shorten'}
                </button>
            </form>

            {error && <p className="error-message">{error}</p>}
            {result && <ShortenResult data={result} />}
        </div>
    );
}