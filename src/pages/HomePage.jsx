import ShortenForm from '../components/ShortenForm';

export default function HomePage(){
    return(
        <div className="page">
            <h1>URL SHORTNER</h1>
            <p className="subtitle">
                Paste a long URL and get a short one in no time.
            </p>
            <ShortenForm/>            
        </div>
    )
}