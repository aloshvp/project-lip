import React from 'react'

const Banner = () => {
    return (
        <section className='bannerWrap'>
            <div className="container">
                <div className="bannerCont">
                    <div className="bannerContTop">
                        <div className="headerStrip">FREE UK SHIPPING ON ORDERS OVER $40</div>
                        <div className="headerLogoMob">
                            <img src="./src/images/project-logo.png" alt="logo" title="logo" />
                        </div>
                        <div className="header">
                            <div className="navMenu">
                                <ul>
                                    <li><a href="javascript://">SHOP</a></li>
                                    <li><a href="javascript://">ABOUT</a></li>
                                    <li><a href="javascript://">LEARN</a></li>
                                </ul>
                            </div>
                            <div className="headerLogo">
                                <img src="./src/images/project-logo.png" alt="logo" title="logo" />
                            </div>
                            <div className="headerBtns">
                                <a href="javascript://">SEARCH</a>
                                <a href="javascript://" className='cart'>CART <em>1</em> </a>
                            </div>
                        </div>
                    </div>
                    <div className="bannerContBtm">
                        <h1>
                            BIG LIPS, <em></em>
                            BIGGER ENERGY
                        </h1>
                        <p>Pur famouos lip liner lines,fills and plumps so you can cheat <em></em>you way to instant lip lift</p>
                        <a href="javascript://">SHOP PLUMP & FILL</a>
                    </div>
                </div>
            </div>
        </section >
    )
}

export default Banner