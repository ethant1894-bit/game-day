function Header({ onNavClick }) {

    return(
        <header>
            <div className='title'>
                <h1>Game Day</h1>
            </div>
            <nav className='navBar'>
                <ul>
                    <li><button onClick={() => onNavClick('body')} className='navBarLink'>Matchup</button></li>
                    <li><button onClick={() => onNavClick('statLeader')} className='navBarLink'>Stats Leaders</button></li>
                    {/*<li><button className='navBarLink'>Button 3</button></li>*/}
                    {/*<li><button className='navBarLink'>Button 4</button></li>*/}
                    {/*<li><button className='navBarLink'>Button 5</button></li>*/}
                </ul>
            </nav>
        </header>
    );
}

export default Header