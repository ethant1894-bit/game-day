function Footer() {
    const currentDate = new Date();
    const gameDayDate = currentDate.toLocaleDateString();
    return(
        <footer>
            <div className="yellowDiv">
                <h3 className="bodyH3">{gameDayDate}</h3>
            </div>
            <div className="footer">
                <h4>Created by Ethan Tino</h4>
            </div>
        </footer>
    );

}
export default Footer