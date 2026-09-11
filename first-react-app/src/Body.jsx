import teamLogo from './assets/calgary-flames-logo.png'
import oppLogo from './assets/oilers-logo.svg'

function Body() {
    let teamName = 'Calgary Flames';
    let opponentName = 'Edmonton Oilers';
    return(
        <>
            <div className='sideBySideContainer'>
                <div className='teamBox' id='ourTeam'>
                    <img className='logo' id='ourLogo' src={teamLogo}>
                    </img>
                </div>
                <div className='teamBox' id='opponentTeam'>
                    <img className='logo' id='theirLogo' src={oppLogo}></img>
                </div>
            </div>
            <div className='sideBySideContainer'>
                <div className='teamBox' id='ourInfo'>
                    Team Name: {teamName}
                </div>
                <div className='teamBox' id='opponentInfo'>
                    Team Name: {opponentName}
                </div>
            </div>
        </>
    );
}
export default Body