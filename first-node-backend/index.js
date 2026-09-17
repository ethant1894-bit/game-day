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

app.use(cors());
app.use(express.json());
updateTeamInfo('CGY');

async function updateTeamInfo(teamAbbrev) {
    let teamValues = await getMatchupData(teamAbbrev);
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

    app.get('/teamStats', (req, res) => {
        const sendData =  {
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
            teamLTenOTL: teamLastTenOtLosses
        };
        res.json(sendData);
    });

    app.listen(PORT, () => {
        console.log(`Server running on port ${PORT}`);
    })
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
            return returnArray;
        }
    } catch (error) {
        console.error(error.message);
    }
}