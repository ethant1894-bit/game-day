function Header() {

    return(
        <header>
            <div className='title'>
                <h1>Game Day</h1>
            </div>
            <nav className='navBar'>
                <ul>
                    <li><a href="#" className='navBarLink'>Matchup</a></li>
                    <li><a href="#" className='navBarLink'>Stats Leaders</a></li>
                    <li><a href="#" className='navBarLink'>Players</a></li>
                    <li><a href="#" className='navBarLink'>HtH Stats</a></li>
                    <li><a href="#" className='navBarLink'>Live Score</a></li>
                </ul>
            </nav>
        </header>
    );
}

export default Header