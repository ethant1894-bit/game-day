const express = require('express');
const cors = require('cors');
const app = express();
const PORT = process.env.port || 5000;

// Constants
const WINS = 0;
const LOSSES = 1;
const OT_LOSSES = 2;
const GOALS_FOR = 3;
const GOALS_AGAINST = 4;
const STREAK_TYPE = 5;
const STREAK_LENGTH = 6;
const DIV_RANK = 7;
const LEAGUE_RANK = 8;
const L_TEN_WINS = 9;
const L_TEN_LOSSES = 10;
const L_TEN_OT_LOSSES = 11;
const DIVISION_NAME = 12;
const TEAM_NAME = 13;
const TEAM_LOGO = 14;

const LAST_GAME_AWAY_SCORE = 0;
const LAST_GAME_AWAY_ABBREV = 1;
const LAST_GAME_HOME_SCORE = 2;
const LAST_GAME_HOME_ABBREV = 3;



app.use(cors());
app.use(express.json());
selectedTeam = 'CGY';
(async () => {
    enemyTeam = await getGameOpponent(selectedTeam);
    await updateTeamInfo(selectedTeam, enemyTeam);

})();

async function updateTeamInfo(teamAbbrev, oppAbbrev) {
    let teamValues = await getMatchupData(teamAbbrev);
    let opValues = await getMatchupData(oppAbbrev);
    let lastGame = await getLastGameData(teamAbbrev);
    let opLastGame = await getLastGameData(oppAbbrev);

    let teamWins = teamValues[WINS];
    let teamLosses = teamValues[LOSSES];
    let teamOtLosses = teamValues[OT_LOSSES];
    let teamGoalsFor = teamValues[GOALS_FOR];
    let teamGoalsAgainst = teamValues[GOALS_AGAINST];
    let teamStreakType = teamValues[STREAK_TYPE];
    let teamStreakLength = teamValues[STREAK_LENGTH];
    let teamDivStandings = teamValues[DIV_RANK];
    let teamLeagueStandings = teamValues[LEAGUE_RANK];
    let teamLastTenWins = teamValues[L_TEN_WINS];
    let teamLastTenLosses = teamValues[L_TEN_LOSSES];
    let teamLastTenOtLosses = teamValues[L_TEN_OT_LOSSES];
    let teamDivison = teamValues[DIVISION_NAME];

    let opWins = opValues[WINS];
    let opLosses = opValues[LOSSES];
    let opOtLosses = opValues[OT_LOSSES];
    let opGoalsFor = opValues[GOALS_FOR];
    let opGoalsAgainst = opValues[GOALS_AGAINST];
    let opStreakType = opValues[STREAK_TYPE];
    let opStreakLength = opValues[STREAK_LENGTH];
    let opDivStandings = opValues[DIV_RANK];
    let opLeagueStandings = opValues[LEAGUE_RANK];
    let opLastTenWins = opValues[L_TEN_WINS];
    let opLastTenLosses = opValues[L_TEN_LOSSES];
    let opLastTenOtLosses = opValues[L_TEN_OT_LOSSES];
    let opDivision = opValues[DIVISION_NAME];    

    let lastGameAwayScore = lastGame[LAST_GAME_AWAY_SCORE];
    let lastGameAwayAbbrev = lastGame[LAST_GAME_AWAY_ABBREV];
    let lastGameHomeScore = lastGame[LAST_GAME_HOME_SCORE];
    let lastGameHomeAbbrev = lastGame[LAST_GAME_HOME_ABBREV];

    let opLastGameAwayScore = opLastGame[LAST_GAME_AWAY_SCORE];
    let opLastGameAwayAbbrev = opLastGame[LAST_GAME_AWAY_ABBREV];
    let opLastGameHomeScore = opLastGame[LAST_GAME_HOME_SCORE];
    let opLastGameHomeAbbrev = opLastGame[LAST_GAME_HOME_ABBREV];

    let teamName = teamValues[TEAM_NAME];
    let opName = opValues[TEAM_NAME];

    let teamLogo = teamValues[TEAM_LOGO];
    let opLogo = opValues[TEAM_LOGO]

    app.get('/teamStats', (req, res) => {
        const sendData =  {
            teamAbbr: teamAbbrev,
            teamWs: teamWins,
            teamLs: teamLosses,
            teamOTLs: teamOtLosses,
            teamGF: teamGoalsFor,
            teamGA: teamGoalsAgainst,
            teamStreakT: teamStreakType,
            teamStreakL: teamStreakLength,
            teamDivRank: teamDivStandings,
            teamLeagueRank: teamLeagueStandings,
            teamLTenW: teamLastTenWins,
            teamLTenL: teamLastTenLosses,
            teamLTenOTL: teamLastTenOtLosses,
            teamDiv: teamDivison,
            opAbbr: oppAbbrev,
            opWs: opWins,
            opLs: opLosses,
            opOTLs: opOtLosses,
            opGF: opGoalsFor,
            opGA: opGoalsAgainst,
            opStreakT: opStreakType,
            opStreakL: opStreakLength,
            opDivRank: opDivStandings,
            opLeagueRank: opLeagueStandings,
            opLTenW: opLastTenWins,
            opLTenL: opLastTenLosses,
            opLTenOTL: opLastTenOtLosses,
            opDiv: opDivision,
            lastGameAScore: lastGameAwayScore,
            lastGameAAbbrev: lastGameAwayAbbrev,
            lastGameHScore: lastGameHomeScore,
            lastGameHAbbrev: lastGameHomeAbbrev,
            opLastGameAScore: opLastGameAwayScore,
            opLastGameAAbbrev: opLastGameAwayAbbrev,
            opLastGameHScore: opLastGameHomeScore,
            opLastGameHAbbrev: opLastGameHomeAbbrev,
            teamFullName: teamName,
            opFullName: opName,
            teamLogo: teamLogo,
            opLogo: opLogo
        };
        res.json(sendData);
    });


}

async function getMatchupData(teamAbbrev) {
    /* dear me: review unofficial NHL API docs before adding to this */
    const url = "https://api-web.nhle.com/v1/standings/now"; // Public Endpoint; no need to hide, just a note for future self though, if an API key, username, or password is needed, use ${env-path-here} instead of hardcoding.
    try {
        const apiResponse = await fetch(url);
        if (!apiResponse.ok) {
            throw new Error(`Error found. ${apiResponse.ok}`);
        }

        const standingsValues = await apiResponse.json();
        
        const teamStandings = standingsValues.standings.find((team) => team.teamAbbrev.default === teamAbbrev.toUpperCase());

        if (teamStandings) {
            let returnArray = [];
            returnArray[WINS] = teamStandings.wins;
            returnArray[LOSSES] = teamStandings.losses;
            returnArray[OT_LOSSES] = teamStandings.otLosses;
            returnArray[GOALS_FOR] = teamStandings.goalFor;
            returnArray[GOALS_AGAINST] = teamStandings.goalAgainst;
            returnArray[STREAK_TYPE] = teamStandings.streakCode;
            returnArray[STREAK_LENGTH] = teamStandings.streakCount;
            returnArray[DIV_RANK] = teamStandings.divisionSequence;
            returnArray[LEAGUE_RANK] = teamStandings.leagueSequence;
            returnArray[L_TEN_WINS] = teamStandings.l10Wins;
            returnArray[L_TEN_LOSSES] = teamStandings.l10Losses;
            returnArray[L_TEN_OT_LOSSES] = teamStandings.l10OtLosses;
            returnArray[DIVISION_NAME] = teamStandings.divisionName;
            returnArray[TEAM_NAME] = teamStandings.teamName.default;
            returnArray[TEAM_LOGO] = teamStandings.teamLogo;
            return returnArray;
        }
    } catch (error) {
        console.error(error.message);
    }
}

async function getLastGameData(teamAbbrev) {
    try {
        const gamesURL = `https://api-web.nhle.com/v1/club-schedule-season/${teamAbbrev}/now`;
        const response = await fetch(gamesURL);
        if (!response.ok) {
            throw new Error(`Error found. ${response.status}`);
        }
        const gameValues = await response.json();
        const gameInfo = gameValues.games.findLast((game) => game.gameState === 'OFF' || game.gameState === 'FINAL');
        if (!gameInfo) {
            return [0, 'N/A', 0, 'N/A'];
        }
        const awayTeam = gameInfo.awayTeam;
        const homeTeam = gameInfo.homeTeam;
        return [awayTeam.score, awayTeam.abbrev, homeTeam.score, homeTeam.abbrev];
    } catch (error) {
        console.error(error.message);
    }
}

async function updateStatLeaders() {

}

async function getGameOpponent(teamAbbrev) {
    try {
        const url = `https://api-web.nhle.com/v1/club-schedule-season/${teamAbbrev}/now`;
        const apiResponse = await fetch(url);
        if (!apiResponse.ok) {
            throw new Error(`Error found. ${apiResponse.ok}`);
        }

        const gameValues = await apiResponse.json();
        
        const gameInfo = gameValues.games.find((game) => game.gameState === 'PRE' || game.gameState === 'FUT' || game.gameState === 'LIVE');
        const awayTeam = gameInfo.awayTeam.abbrev;
        const homeTeam = gameInfo.homeTeam.abbrev;
        if (awayTeam == teamAbbrev) {
            return homeTeam;
        } else {
            return awayTeam;
        }
    } catch (error) {
        console.error(error.message);
    }
}

/* async function getStatLeaders(teamAbbrev) {
    const statLeadURL = `https://api-web.nhle.com/v1/club-stats/${teamAbbrev}/now`;
    try {
        const apiResponse = await fetch(statLeadURL);

    } catch (error) {
        console.error(error.message);
    }  
} */

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
})