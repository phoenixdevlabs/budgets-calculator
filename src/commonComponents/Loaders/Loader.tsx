import "./loader.scss";

export const Loader = () => {
    return (
        <div className="loader">
            <div className="loader--full">
                <p className="loader__text">Loading...</p>
                <div className="loader__dots-container">
                    <div className="loader__dot loader__dot--1"></div>
                    <div className="loader__dot loader__dot--2"></div>
                    <div className="loader__dot loader__dot--3"></div>
                </div>
            </div>
        </div>
    );
};

export const InlineLoader = () => {
    return (
        <div className="loader--inline">
            <div className="loader__dots-container">
                <div className="loader__dot loader__dot--1"></div>
                <div className="loader__dot loader__dot--2"></div>
                <div className="loader__dot loader__dot--3"></div>
            </div>
        </div>
    );
};
