import { Link } from 'react-router-dom';

function CTAButton({text, className, to, onClick, disabled, type}){

        if(to){
            return(
                <Link to={to}>
                    <button type={type} onClick={onClick} className={`${className} cta-button`} disabled={disabled}>
                        {text}
                    </button>
                </Link>
            );
        }

        return(
            <div>
                 <button type={type} onClick={onClick} className={`${className} cta-button`} disabled={disabled}>
                    {text}
                </button>
            </div>
        );


       
        
    
    
    
}

export default CTAButton;