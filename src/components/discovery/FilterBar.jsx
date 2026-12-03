import styles from "./FilterBar.module.css";

function FIlterBar() {
    return(
        <>
            <div className="d-flex">
                <p className="">A little of everything</p>
                <div className="d-flex justify-content-center">
                    <button type="button">All recipes</button>
                    <button type="button">Breackfast</button>
                    <button type="button">Lunch</button>
                    <button type="button">Dinner</button>
                    <button type="button">Desserts</button>
                    <button type="button">Vegetarian</button>
                    <button type="button">Quick & easy</button>
                </div>
            </div>
        </>
    );
}

export default FIlterBar;