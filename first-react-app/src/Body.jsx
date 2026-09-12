import teamLogo from './assets/calgary-flames-logo.png'
import oppLogo from './assets/oilers-logo.svg'

function Body() {
    // Placeholder Values
    let teamName = 'Calgary Flames';
    let opponentName = 'Edmonton Oilers';
    let wins = 0;
    let losses = 0;
    let otLosses = 0;
    let record = `${wins}-${losses}-${otLosses}`;
    let divisionRank = '1st';
    let leagueRank = '1st';
    let division = 'Pacific';
    let opWins = 0;
    let opLosses = 0;
    let opOtLosses = 0;
    let opRecord = `${opWins}-${opLosses}-${opOtLosses}`;
    let opDivisionRank = '31st';
    let opLeagueRank = '31st';
    let opDivision = 'Pacific';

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
                    {teamName}<br></br>
                    <h3 className='standingsText'>{record}</h3>
                    {divisionRank} in the {division}<br></br>
                    {leagueRank} in the NHL
                </div>
                <div className='teamBox' id='opponentInfo'>
                    {opponentName}<br></br>
                    <h3 className='standingsText'>{opRecord}</h3>
                    {opDivisionRank} in the {opDivision}<br></br>
                    {opLeagueRank} in the NHL
                </div>
            </div>
        </>
    );
}
export default Body