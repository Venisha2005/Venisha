import './about.css';
import hurdleImage from './assets/hang.png'; 

export default function About() {
  return (
    <div className="about-section">
      <div className="about-content">
        <h2>
          ABOUT<br />THE RACE
        </h2>
        <p>
          This is a race of yourself to yourself.<br />
          Fight the race! Develope the website.<br />
          Complete the task.<br />
          As a developer, it's Not That hard.
        </p>

        <div className="hurdle-wrapper">
          <img src={hurdleImage} className="hurdle hurdle-1" alt="hurdle" />
          <img src={hurdleImage} className="hurdle hurdle-2" alt="hurdle" />
          <img src={hurdleImage} className="hurdle hurdle-3" alt="hurdle" />
          <img src={hurdleImage} className="hurdle hurdle-4" alt="hurdle" />
        </div>
      </div>
    </div>
  );
}

