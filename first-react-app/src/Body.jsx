import { useState, useEffect } from 'react';



function Body() {

    const [backendData, setBackendData] = useState(null);
    const [loading, setLoading] = useState(true);
    useEffect(() => {
        fetch('http://localhost:5000/teamStats').then((response) => response.json()).then((data) => {
            setBackendData(data);
            setLoading(false);
        }).catch((error) => {
            console.error("Data was unable to be fetched: ", error)
            setLoading(false);
        });
        
    }, []);

  useEffect(() => {
    if (backendData?.teamAbbr) {
      let teamAbbrev = backendData.teamAbbr;
      document.documentElement.style.setProperty('--team-primary', `var(--${teamAbbrev}-primary)`);
      document.documentElement.style.setProperty('--team-secondary', `var(--${teamAbbrev}-secondary)`);
      document.documentElement.style.setProperty('--team-accent', `var(--${teamAbbrev}-accent)`);
    }
  }, [backendData]);


    if (loading) {
        return <p>Loading data...</p>;
    }

    if (!backendData) {
        return <p>Error loading team data.</p>;
    }

    let teamName = backendData.teamFullName;
    let opponentName = backendData.opFullName;
    let wins = backendData.teamWs;
    let losses = backendData.teamLs;
    let otLosses = backendData.teamOTLs;
    let record = standings(wins, losses, otLosses);
    let divisionRank = standingEnding(backendData.teamDivRank);
    let leagueRank = standingEnding(backendData.teamLeagueRank);
    let division = backendData.teamDiv;
    let opWins = backendData.opWs;
    let opLosses = backendData.opLs;
    let opOtLosses = backendData.opOTLs;
    let opRecord = standings(opWins, opLosses, opOtLosses);
    let opDivisionRank = standingEnding(backendData.opDivRank);
    let opLeagueRank = standingEnding(backendData.opLeagueRank);
    let opDivision = backendData.opDiv;
    let teamStreakCount = backendData.teamStreakL;
    let teamStreakCode = backendData.teamStreakT;
    let opStreakCount = backendData.opStreakL;
    let opStreakCode = backendData.opStreakT;
    let teamLastTenWins = backendData.teamLTenW;
    let teamLastTenLosses = backendData.teamLTenL;
    let teamLastTenOtLosses = backendData.teamLTenOTL;
    let teamLastTenRecord = standings(teamLastTenWins, teamLastTenLosses, teamLastTenOtLosses);
    let opLastTenWins = backendData.opLTenW;
    let opLastTenLosses = backendData.opLTenL;
    let opLastTenOtLosses = backendData.opLTenOTL;
    let opLastTenRecord = standings(opLastTenWins, opLastTenLosses, opLastTenOtLosses);
    let teamGoalsFor = backendData.teamGF;
    let teamGoalsAgainst = backendData.teamGA;
    let teamGoalDiff = teamGoalsFor - teamGoalsAgainst;
    let opGoalsFor = backendData.opGF;
    let opGoalsAgainst = backendData.opGA;
    let opGoalDiff = opGoalsFor - opGoalsAgainst;
    
    let lastGameAwayScore = backendData.lastGameAScore;
    let lastGameAwayAbbrev = backendData.lastGameAAbbrev;
    let lastGameHomeScore = backendData.lastGameHScore;
    let lastGameHomeAbbrev = backendData.lastGameHAbbrev;

    let opLastGameAwayScore = backendData.opLastGameAScore;
    let opLastGameAwayAbbrev = backendData.opLastGameAAbbrev;
    let opLastGameHomeScore = backendData.opLastGameHScore;
    let opLastGameHomeAbbrev = backendData.opLastGameHAbbrev;

    let teamLogo = backendData.teamLogo;
    let opLogo = backendData.opLogo;
    
    let gameDate = backendData.gameDate;
    return(      
        <>
            <div className='sideBySideContainer'>
                <div className='teamBox ourTeam'>
                    <img className='logo' src={teamLogo}>
                    </img>
                </div>
                <div className='teamBox opponentTeam'>
                    <img className='logo' src={opLogo}></img>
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
                    <h2>{lastGameAwayAbbrev} {lastGameAwayScore} - {lastGameHomeScore} {lastGameHomeAbbrev}</h2>
                </div>
                <div className='teamBox opponentTeam'>
                    <h3 className='scoreTitle'>Last Game:</h3> <br></br>
                    <h2>{opLastGameAwayAbbrev} {opLastGameAwayScore} - {opLastGameHomeScore} {opLastGameHomeAbbrev}</h2>
                </div>
            </div>
            <div className="yellowDiv">
                <h3 className="bodyH3">Game Time: {gameDate}</h3>
            </div>
        </>
    );
}

function standings(wins, losses, overtimeLosses) {
    return `${wins}-${losses}-${overtimeLosses}`;
}
export default Body

function standingEnding(rank) {
    let lastDigitOfRank = rank % 10;
    if (lastDigitOfRank == 1 && rank == 11) {
        return rank + "st";
    } else if (lastDigitOfRank == 2 && rank != 12) {
        return rank + "nd";
    } else if (lastDigitOfRank == 3 && rank != 13) {
        return rank + "rd"
    } 
    else {
        return rank + "th";
    }
}