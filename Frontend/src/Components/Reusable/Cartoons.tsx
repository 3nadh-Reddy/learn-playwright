import login1 from "../../Assets/login1.jpg";
import login2 from "../../Assets/login2.jpg";
import login3 from "../../Assets/login3.jpg";
import login4 from "../../Assets/login4.jpg";

export default function Cartoons() {
  return (
    <div className="login-cartoons">
      <div className="cartoon1">
        <img src={login1} alt="Login Cartoon 1" />
      </div>
      <div className="cartoon2">
        <img src={login2} alt="Login Cartoon 2" />
      </div>
      <div className="cartoon3">
        <img src={login3} alt="Login Cartoon 3" />
      </div>
      <div className="cartoon4">
        <img src={login4} alt="Login Cartoon 4" />
      </div>
    </div>
  );
}