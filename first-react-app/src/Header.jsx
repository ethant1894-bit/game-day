function Header() {

    return(
        <header>
            <div className='title'>
                <h1>Game Day</h1>
            </div>
            <nav className='navBar'>
                <ul>
                    <li><a href="#">Matchup</a></li>
                    <li><a href="#">Stats Leaders</a></li>
                    <li><a href="#">Players</a></li>
                    <li><a href="#">HtH Stats</a></li>
                    <li><a href="#">Team Info</a></li>
                </ul>
            </nav>
            <img src="https://placehold.co/600x400" alt="Placeholder 16:9 Image">
                </img>
        </header>
    );
}

export default Header