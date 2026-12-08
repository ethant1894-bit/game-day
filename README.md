# Game Day

This is a personal project for learning React.js, Node.js, and the JavaScript language as a whole, as well as API endpoint creation between a given frontend and backend using Express.
There isn't a local database and it is completely dependent on the official NHL API.

## Getting Started
1. Open two terminals. In one of them, use `cd first-node-backend` to enter the backend directory. We will refer to this as the backend terminal. In the other, use `cd first-react-app` to enter the frontend directory. We will refer to this as the frontend terminal.
2. Next, in the backend directory, run `node index.js`. Wait until you see the message "Server running on port 500."
3. Then in the frontend directory, run `npm run dev` (For now, we can only run this in development mode.)
4. Eventually, the data should load and you can switch between two pages: the matchup page and the stat leaders page.
5. For the selected team, you should automatically see their stats and their opponent's stats

## Changing the Team
1. Unfortunately, switching between teams is only doable through changing the `selectedTeam` variable on line 40 of index.js. You will have to know the abbreviation for the team you want to see the matchup stats for.
2. If you have started a server for another team, you will have to reset it. Go to your backend terminal and use Ctrl+C to stop the server. Start it again using `node index.js`
3. You will not have to reset the frontend. You will likely have to reload, however.

### List of Abbreviations
- Anaheim Ducks - ANA
- Boston Bruins - BOS
- Buffalo Sabres - BUF
- Calgary Flames - CGY
- Carolina Hurricanes - CAR
- Chicago Blackhawks - CHI
- Colorado Avalanche - COL
- Columbus Blue Jackets - CBJ
- Dallas Stars - DAL
- Detroit Red Wings - DET
- Edmonton Oilers - EDM
- Florida Panthers - FLA
- Los Angeles Kings - LAK
- Minnesota Wild - MIN
- Montréal Canadiens - MTL
- Nashville Predators - NSH
- New Jersey Devils - NJD
- New York Islanders - NYI
- New York Rangers - NYR
- Ottawa Senators - OTT
- Philadelphia Flyers - PHI
- Pittsburgh Penguins - PIT
- San Jose Sharks - SJS
- Seattle Kraken - SEA
- St. Louis Blues - STL
- Tampa Bay Lightning - TBL
- Toronto Maple Leafs - TOR
- Utah Mammoth - UTA
- Vancouver Canucks - VAN
- Vegas Golden Knights - VGK
- Washington Capitals - WSH
- Winnipeg Jets - WPG
