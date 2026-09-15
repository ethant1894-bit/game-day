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
    let opOtLosses = 3;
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
    let teamGoalsFor = 0;
    let teamGoalsAgainst = 0;
    let teamGoalDiff = teamGoalsFor - teamGoalsAgainst;
    let opGoalsFor = 0;
    let opGoalsAgainst = 30;
    let opGoalDiff = opGoalsFor - opGoalsAgainst;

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
                    <h3 className="scoreTitle">{teamName}</h3><br></br>
                    <h3 className='standingsText'>{record}</h3>
                </div>
                <div className='teamBox opponentInfo'>
                    <h3 className="scoreTitle">{opponentName}</h3><br></br>
                    <h3 className='standingsText'>{opRecord}</h3>
                </div>
            </div>
            <div className='sideBySideContainer'>
                <div className='teamBox ourTeam'>
                    {divisionRank} in the {division}<br></br>
                    {leagueRank} in the NHL <br></br>
                    Current Streak: {teamStreakCount} {teamStreakCode}s <br></br>
                    Last Ten Games: {teamLastTenRecord} <br></br>
                </div>
                <div className='teamBox opponentTeam'>
                    {opDivisionRank} in the {opDivision}<br></br>
                    {opLeagueRank} in the NHL <br></br>
                    Current Streak: {opStreakCount} {opStreakCode}s <br></br>
                    Last Ten Games: {opLastTenRecord} <br></br>

                </div>
            </div>
            <div className='sideBySideContainer'>
                <div className='teamBox ourInfo'>
                    Goals For: {teamGoalsFor} <br></br>
                    Goals Against: {teamGoalsAgainst} <br></br>
                    Goals Diff: {teamGoalDiff}
                </div>
                <div className='teamBox opponentInfo'>
                    Goals For: {opGoalsFor} <br></br>
                    Goals Against: {opGoalsAgainst} <br></br>
                    Goals Diff: {opGoalDiff}
                </div>
            </div>
            <div className='sideBySideContainer'>
                <div className='teamBox ourTeam'>
                    <h3 className='scoreTitle'>Last Game: </h3><br></br>
                    <h2>CGY 5 - VAN 2</h2>
                </div>
                <div className='teamBox opponentTeam'>
                    <h3 className='scoreTitle'>Last Game:</h3> <br></br>
                    <h2>EDM 0 - WPG 3</h2>
                </div>
            </div>
        </>
    );
}

function standings(wins, losses, overtimeLosses) {
    return `${wins}-${losses}-${overtimeLosses}`;
}
export default Body