import { PiBookOpenBold } from "react-icons/pi";
import { CgFileDocument } from "react-icons/cg";
import { PiUploadSimpleBold } from "react-icons/pi";
import {FiTrendingUp }  from "react-icons/fi";
function Dashboard() {
const cards = [
  {
    title: "Total Documents",
    value: 9,
    desc: "Available for download",
    icon: <CgFileDocument />
  },
  {
    title: "My Uploads",
    value: 1,
    desc: "Documents uploaded",
    icon: <PiUploadSimpleBold />
  },
  {
    title: "Total Downloads",
    value: 522,
    desc: "Across all documents",
    icon: <FiTrendingUp />
  }
];
    return (<div className="dashboard">
       <div className="header">

 <div className="logo">
  <div className="logo-box">
    <PiBookOpenBold className="logo-icon" />
  </div>

  <div className="logo-text">
    <h1>EduDoc Portal</h1>
    <p>Document Management System</p>
  </div>
</div>

  <div className="profile">
    <div className="avatar">JD</div>
    <div className="user-info">
        <span className="username">John Doe</span>
        <span className="badge">Student</span>
    </div>
  </div>
        </div>

        <div className="welcome">
            <h1>Welcome to EduDoc Portal, John Doe</h1>
            <p>Access your study materials and upload your notes. </p>
        </div>
        <div className="stats">
            {cards.map((card, index) => (
               <div key={index} className="card">
                <div className="card-top">
            <div className="card-icon">{card.icon}</div>
             </div>
                <h3>{card.title}</h3>
                <h1>{card.value}</h1>
                <p>{card.desc}</p>
                </div>
            ))}
        </div>
    </div>
    );
}
export default Dashboard;