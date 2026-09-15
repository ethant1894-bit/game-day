import teamLogo from './assets/calgary-flames-logo.png'
import oppLogo from './assets/oilers-logo.svg'

function Body() {
    // Placeholder Values
    let teamName = 'Calgary Flames';
    let opponentName = 'Edmonton Oilers';
    let wins = 0;
    let losses = 0;
    let otLosses = 0;
    let record = standings(wins, losses, otLosses);
    let divisionRank = '1st';
    let leagueRank = '1st';
    let division = 'Pacific';
    let opWins = 0;
    let opLosses = 0;
    let opOtLosses = 0;
    let opRecord = standings(opWins, opLosses, opOtLosses);
    let opDivisionRank = '31st';
    let opLeagueRank = '31st';
    let opDivision = 'Pacific';
    let teamStreakCount = '0';
    let teamStreakCode = 'W';
    let opStreakCount = '0';
    let opStreakCode = 'L';
    let teamLastTenWins = 0;
    let teamLastTenLosses = 0;
    let teamLastTenOtLosses = 0;
    let teamLastTenRecord = standings(teamLastTenWins, teamLastTenLosses, teamLastTenOtLosses);
    let opLastTenWins = 0;
    let opLastTenLosses = 0;
    let opLastTenOtLosses = 0;
    let opLastTenRecord = standings(opLastTenWins, opLastTenLosses, opLastTenOtLosses);


    return(
        <>
            <div className='sideBySideContainer'>
                <div className='teamBox ourTeam'>
                    <img className='logo' src={teamLogo}>
                    </img>
                </div>
                <div className='teamBox opponentTeam'>
                    <img className='logo' src={oppLogo}></img>
                </div>
            </div>
            <div className='sideBySideContainer'>
                <div className='teamBox ourInfo'>
                    {teamName}<br></br>
                    <h3 className='standingsText'>{record}</h3>
                    {divisionRank} in the {division}<br></br>
                    {leagueRank} in the NHL
                </div>
                <div className='teamBox opponentInfo'>
                    {opponentName}<br></br>
                    <h3 className='standingsText'>{opRecord}</h3>
                    {opDivisionRank} in the {opDivision}<br></br>
                    {opLeagueRank} in the NHL
                </div>
            </div>
            <div className='sideBySideContainer'>
                <div className='teamBox ourTeam'>
                    Current Streak: {teamStreakCount} {teamStreakCode}s <br></br>
                    Last Ten Games: {teamLastTenRecord} <br></br>

                </div>
                <div className='teamBox opponentTeam'>
                    Current Streak: {opStreakCount} {opStreakCode}s <br></br>
                    Last Ten Games: {opLastTenRecord} <br></br>
                </div>
            </div>
        </>
    );
}

function standings(wins, losses, overtimeLosses) {
    return `${wins}-${losses}-${overtimeLosses}`;
}
export default Body