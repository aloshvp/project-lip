import React from 'react'

const FooterForm = () => {
    return (
        <div className="footerFormWrap">
            <div className="container">
                <div className="footerFormCont">
                    <div className="footerFormLft">
                        <h4>GET ON THE VIP LIST</h4>
                        <p>Sign up for 15% off and be the first to know about our latest offers & news</p>
                    </div>
                    <div className="footerFormRght">
                        <form>
                            <div className="row">
                                <input type="text" placeholder='Your Name' required />
                                <input type="email" placeholder='Your Email' required />
                            </div>
                            <div className="row">
                                <a href="javascript://" className='signUpBtn'>SIGN UP</a>
                            </div>
                            <div className="row">
                                <span>*By signing up,you agree to our Privacy policy.</span>
                            </div>
                        </form>
                    </div>
                </div>
            </div >
        </div >
    )
}

export default FooterForm
