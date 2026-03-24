import React, { useContext } from 'react';
import { LayoutTemplate, Menu } from 'lucide-react';
import { landingPageStyles } from '../assets/dummyStyle';
import { useState } from 'react';
import { UserContext } from '../context/userContext';
import { useNavigate } from 'react-router-dom';

const LandingPage = () =>{

    const {user} = useContext(UserContext);
    const navigate = useNavigate()

    const [mobileMenuOpen, setMobileMenuOpen ] = useState(false);
    return (
        <div className={landingPageStyles.container}>
            <header className={landingPageStyles.header}>
                <div className={landingPageStyles.headerContainer}>
                    <div className={landingPageStyles.logoContainer} >
                        <div className={landingPageStyles.logoIcon}>
                            <LayoutTemplate className={landingPageStyles.logoContainer} />
                        </div>
                        <span className={landingPageStyles.logoText}>
                            ResumeXpert
                        </span>
                    </div>

                        <button className={landingPageStyles.mobileMenuButton}
                           onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
                            {mobileMenuOpen ? 
                            <X  size={24} className={landingPageStyles.mobileMenuIcon} /> :
                            <Menu size={24} className={landingPageStyles.mobileMenuIcon} /> } 
                        </button>
                    
                    <div className='hidden md:flex items-center'>

                    </div>

                </div>
            </header>
        </div>
    )
}

export default LandingPage;