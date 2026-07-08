import i from "../assets/react.svg";

export default function Header() {
  return (
    <>
    <header className="header">
        <div className="logo">
        <img src={i} alt="TaskList Logo" srcset="" />
        <span>TaskList</span>
        </div>
        <div className="themeSelector">
            <span className="light"></span>
            <span className="medium"></span>
            <span className="dark"></span>
            <span className="gOne"></span>
            <span className="gTwo activeTheme"></span>
            <span className="gThree"></span>
        </div>
    </header>
    </>
  );  
}