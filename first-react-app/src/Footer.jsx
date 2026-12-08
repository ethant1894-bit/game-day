function Footer() {
    const currentDate = new Date();
    const gameDayDate = currentDate.toLocaleDateString();
    return(
        <footer>
            {/*<div className="yellowDiv">
                <h3 className="bodyH3">{gameDayDate}</h3>
            </div>*/}
            <div className="footer">
                <h6>Created by Ethan Tino</h6>
            </div>
            <div className="yellowDiv">
                <h3 className='bodyH3'>Not affiliated with the NHL.</h3>
            </div>
        </footer>
    );

}
export default Footer