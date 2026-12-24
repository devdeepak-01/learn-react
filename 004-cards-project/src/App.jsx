import Card from "./components/Card";

const App = () => {

const jobs = [
  {
    id: 1,
    company: "Amazon",
    logo: "https://www.google.com/s2/favicons?domain=amazon.com&sz=128",
    posted: "5 Days Ago",
    position: "Senior UI/UX Designer",
    type: "Part-Time",
    level: "Senior Level",
    salary: "$140/hr",
    location: "Mumbai, India"
  },
  {
    id: 2,
    company: "Google",
    logo: "https://www.google.com/s2/favicons?domain=google.com&sz=128",
    posted: "2 Days Ago",
    position: "Frontend Developer",
    type: "Full-Time",
    level: "Mid Level",
    salary: "$120/hr",
    location: "Bangalore, India"
  },
  {
    id: 3,
    company: "Microsoft",
    logo: "https://www.google.com/s2/favicons?domain=microsoft.com&sz=128",
    posted: "1 Day Ago",
    position: "Backend Developer",
    type: "Full-Time",
    level: "Senior Level",
    salary: "$150/hr",
    location: "Hyderabad, India"
  },
  {
    id: 4,
    company: "Netflix",
    logo: "https://www.google.com/s2/favicons?domain=netflix.com&sz=128",
    posted: "3 Days Ago",
    position: "React Developer",
    type: "Remote",
    level: "Junior Level",
    salary: "$90/hr",
    location: "Remote, India"
  },
  {
    id: 5,
    company: "Adobe",
    logo: "https://www.google.com/s2/favicons?domain=adobe.com&sz=128",
    posted: "6 Days Ago",
    position: "Product Designer",
    type: "Full-Time",
    level: "Mid Level",
    salary: "$110/hr",
    location: "Noida, India"
  },
  {
    id: 6,
    company: "Flipkart",
    logo: "https://www.google.com/s2/favicons?domain=flipkart.com&sz=128",
    posted: "4 Days Ago",
    position: "MERN Stack Developer",
    type: "Full-Time",
    level: "Junior Level",
    salary: "$80/hr",
    location: "Bangalore, India"
  },
  {
    id: 7,
    company: "Spotify",
    logo: "https://www.google.com/s2/favicons?domain=spotify.com&sz=128",
    posted: "7 Days Ago",
    position: "Software Engineer",
    type: "Part-Time",
    level: "Mid Level",
    salary: "$130/hr",
    location: "Remote, India"
  },
  {
    id: 8,
    company: "Tesla",
    logo: "https://www.google.com/s2/favicons?domain=tesla.com&sz=128",
    posted: "2 Days Ago",
    position: "UI Developer",
    type: "Full-Time",
    level: "Senior Level",
    salary: "$160/hr",
    location: "Pune, India"
  },
  {
    id: 9,
    company: "Uber",
    logo: "https://www.google.com/s2/favicons?domain=uber.com&sz=128",
    posted: "8 Days Ago",
    position: "Node.js Developer",
    type: "Contract",
    level: "Mid Level",
    salary: "$100/hr",
    location: "Gurgaon, India"
  },
  {
    id: 10,
    company: "IBM",
    logo: "https://www.google.com/s2/favicons?domain=ibm.com&sz=128",
    posted: "1 Day Ago",
    position: "Cyber Security Analyst",
    type: "Full-Time",
    level: "Junior Level",
    salary: "$95/hr",
    location: "Kolkata, India"
  }
];

console.log(jobs)



  return (
    <div className="parent">
     {jobs.map((ele)=> 
     { 
      return <Card />}
      )}
     
    </div>
  );
};

export default App;
