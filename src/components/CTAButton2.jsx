import { Link } from 'react-router-dom';

export default function CTAButton2({text, className, to, onClick, disabled, type}){

    return(<>

        <Link to={to}>
            <button type={type} onClick={onClick} className={`${className} cta-button2`} disabled={disabled}>
                {text}
            </button>
        </Link>
        
    
    
    
    </>)
}

