import {useEffect, useState} from "react";

function StatLeader() {
    const [backendData, setBackendData] = useState(null);
    const [loading, setLoading] = useState(true);
    useEffect(() => {
        fetch('http://localhost:5000/statLeaders').then((response) => response.json()).then((data) => {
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

    let teamGoalLeaders = backendData.teamGoalLeaders;
    let teamAssistLeaders = backendData.teamAssistLeaders;
    let teamPointsLeaders = backendData.teamPointLeaders;
    let teamPlusMinusLeaders = backendData.teamPlusMinusLeaders;
    let teamGAALeaders = backendData.teamGAALeaders;
    let teamSavePercentageLeaders = backendData.teamSavePercentageLeaders;

    let opGoalLeaders = backendData.opGoalLeaders;
    let opAssistLeaders = backendData.opAssistLeaders;
    let opPointsLeaders = backendData.opPointLeaders;
    let opPlusMinusLeaders = backendData.opPlusMinusLeaders;
    // let opGAALeaders = backendData.opGAALeaders;
    let opSavePercentageLeaders = backendData.opSavePercentageLeaders;

    return (
        <>
            <div className="sideBySideContainer">
                <div className='ourTeam teamBox'>
                    <h3 className='scoreTitle'>Points</h3>
                    <div className="sideBySideContainer">
                        <h4>1. {teamPointsLeaders[0].firstName.default} {teamPointsLeaders[0].lastName.default} - {teamPointsLeaders[0].points}<br></br>
                            2. {teamPointsLeaders[1].firstName.default} {teamPointsLeaders[1].lastName.default} - {teamPointsLeaders[1].points}<br></br>
                            3. {teamPointsLeaders[2].firstName.default} {teamPointsLeaders[2].lastName.default} - {teamPointsLeaders[2].points}</h4>
                    </div>
                </div>

                <div className='opponentTeam teamBox'>
                    <h3 className='scoreTitle'>Points</h3>
                    <div className="sideBySideContainer">
                        <h4>1. {opPointsLeaders[0].firstName.default} {opPointsLeaders[0].lastName.default} - {opPointsLeaders[0].points}<br></br>
                            2. {opPointsLeaders[1].firstName.default} {opPointsLeaders[1].lastName.default} - {opPointsLeaders[1].points}<br></br>
                            3. {opPointsLeaders[2].firstName.default} {opPointsLeaders[2].lastName.default} - {opPointsLeaders[2].points}</h4>
                    </div>
                </div>
            </div>
            <div className="sideBySideContainer">
                <div className='ourInfo teamBox'>
                    <h3 className='scoreTitle'>Goals</h3>
                    <div className="sideBySideContainer">
                        <h4>1. {teamGoalLeaders[0].firstName.default} {teamGoalLeaders[0].lastName.default} - {teamGoalLeaders[0].goals}<br></br>
                            2. {teamGoalLeaders[1].firstName.default} {teamGoalLeaders[1].lastName.default} - {teamGoalLeaders[1].goals}<br></br>
                            3. {teamGoalLeaders[2].firstName.default} {teamGoalLeaders[2].lastName.default} - {teamGoalLeaders[2].goals}</h4>
                    </div>
                </div>
                <div className='opponentInfo teamBox'>
                    <h3 className='scoreTitle'>Goals</h3>
                    <div className="sideBySideContainer">
                        <h4>1. {opGoalLeaders[0].firstName.default} {opGoalLeaders[0].lastName.default} - {opGoalLeaders[0].goals}<br></br>
                            2. {opGoalLeaders[1].firstName.default} {opGoalLeaders[1].lastName.default} - {opGoalLeaders[1].goals}<br></br>
                            3. {opGoalLeaders[2].firstName.default} {opGoalLeaders[2].lastName.default} - {opGoalLeaders[2].goals}</h4>
                    </div>
                </div>
            </div>
            <div className="sideBySideContainer">
                <div className='ourTeam teamBox'>
                    <h3 className='scoreTitle'>Assists</h3>
                    <div className="sideBySideContainer">
                        <h4>1. {teamAssistLeaders[0].firstName.default} {teamAssistLeaders[0].lastName.default} - {teamAssistLeaders[0].assists}<br></br>
                            2. {teamAssistLeaders[1].firstName.default} {teamAssistLeaders[1].lastName.default} - {teamAssistLeaders[1].assists}<br></br>
                            3. {teamAssistLeaders[2].firstName.default} {teamAssistLeaders[2].lastName.default} - {teamAssistLeaders[2].assists}</h4>
                    </div>
                </div>
                <div className='opponentTeam teamBox'>
                    <h3 className='scoreTitle'>Assists</h3>
                    <div className="sideBySideContainer">
                        <h4>1. {opAssistLeaders[0].firstName.default} {opAssistLeaders[0].lastName.default} - {opAssistLeaders[0].assists}<br></br>
                            2. {opAssistLeaders[1].firstName.default} {opAssistLeaders[1].lastName.default} - {opAssistLeaders[1].assists}<br></br>
                            3. {opAssistLeaders[2].firstName.default} {opAssistLeaders[2].lastName.default} - {opAssistLeaders[2].assists}</h4>
                    </div>
                </div>  
            </div>
            <div className="sideBySideContainer">
                <div className='ourInfo teamBox'>
                    <h3 className='scoreTitle'>Plus/Minus</h3>
                    <div className="sideBySideContainer">
                        <h4>1. {teamPlusMinusLeaders[0].firstName.default} {teamPlusMinusLeaders[0].lastName.default} - {teamPlusMinusLeaders[0].plusMinus}<br></br>
                            2. {teamPlusMinusLeaders[1].firstName.default} {teamPlusMinusLeaders[1].lastName.default} - {teamPlusMinusLeaders[1].plusMinus}<br></br>
                            3. {teamPlusMinusLeaders[2].firstName.default} {teamPlusMinusLeaders[2].lastName.default} - {teamPlusMinusLeaders[2].plusMinus}</h4>
                    </div>
                </div>
                <div className='opponentInfo teamBox'>
                    <h3 className='scoreTitle'>Plus/Minus</h3>
                    <div className="sideBySideContainer">
                        <h4>1. {opPlusMinusLeaders[0].firstName.default} {opPlusMinusLeaders[0].lastName.default} - {opPlusMinusLeaders[0].plusMinus}<br></br>
                            2. {opPlusMinusLeaders[1].firstName.default} {opPlusMinusLeaders[1].lastName.default} - {opPlusMinusLeaders[1].plusMinus}<br></br>
                            3. {opPlusMinusLeaders[2].firstName.default} {opPlusMinusLeaders[2].lastName.default} - {opPlusMinusLeaders[2].plusMinus}</h4>
                    </div>
                </div>
            </div>
            <div className="sideBySideContainer">
                <div className='ourTeam teamBox'>
                    <h3 className='scoreTitle'>Save Percentage</h3>
                    <div className="sideBySideContainer">
                        <h4>1. {teamSavePercentageLeaders[0].firstName.default} {teamSavePercentageLeaders[0].lastName.default} - {teamSavePercentageLeaders[0].savePercentage}<br></br>
                            2. {teamSavePercentageLeaders[1].firstName.default} {teamSavePercentageLeaders[1].lastName.default} - {teamSavePercentageLeaders[1].savePercentage}<br></br>
                            </h4>
                    </div>
                </div>
                <div className='opponentTeam teamBox'>
                    <h3 className='scoreTitle'>Save Percentage</h3>
                    <div className="sideBySideContainer">
                        <h4>1. {opSavePercentageLeaders[0].firstName.default} {opSavePercentageLeaders[0].lastName.default} - {opSavePercentageLeaders[0].savePercentage}<br></br>
                            2. {opSavePercentageLeaders[1].firstName.default} {opSavePercentageLeaders[1].lastName.default} - {opSavePercentageLeaders[1].savePercentage}<br></br>
                        </h4>
                    </div>
                </div>
            </div>
            <div className="yellowDiv">
                <h3 className="bodyH3">Stat Leaders</h3>
            </div>
        </>
    );
}

export default StatLeader