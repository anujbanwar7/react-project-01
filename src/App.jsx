import React from "react";
import Card from "./components/Card";

const App = () => {

  const jobs = [
  {

    brandLogo: "https://cdn.simpleicons.org/google",
    companyName: "Google",
    datePosted: "5 days ago",
    post: "Frontend Developer",
    tag1: "Full-time",
    tag2: "Junior Level",
    pay: 65,
    location: "Mumbai, India",
  },
  {
    
    brandLogo: "https://www.google.com/s2/favicons?domain=amazon.com&sz=128",
    companyName: "Amazon",
    datePosted: "2 weeks ago",
    post: "Senior UI/UX Designer",
    tag1: "Part-time",
    tag2: "Senior Level",
    pay: 85,
    location: "Bengaluru, India",
  },
  {
    
    brandLogo: "https://cdn.simpleicons.org/meta",
    companyName: "Meta",
    datePosted: "1 week ago",
    post: "React Developer",
    tag1: "Full-time",
    tag2: "Junior Level",
    pay: 70,
    location: "Hyderabad, India",
  },
  {
    
    brandLogo: "https://cdn.simpleicons.org/apple/000000",
    companyName: "Apple",
    datePosted: "3 days ago",
    post: "iOS Developer",
    tag1: "Full-time",
    tag2: "Senior Level",
    pay: 95,
    location: "Gurugram, India",
  },
  {
    
    brandLogo: "https://cdn.simpleicons.org/netflix",
    companyName: "Netflix",
    datePosted: "10 weeks ago",
    post: "Backend Developer",
    tag1: "Part-time",
    tag2: "Senior Level",
    pay: 110,
    location: "Mumbai, India",
  },
  {
    
    brandLogo: "https://www.google.com/s2/favicons?domain=microsoft.com&sz=128",
    companyName: "Microsoft",
    datePosted: "6 days ago",
    post: "Software Engineer",
    tag1: "Full-time",
    tag2: "Junior Level",
    pay: 75,
    location: "Noida, India",
  },
  {
   
    brandLogo: "https://uxwing.com/wp-content/themes/uxwing/download/brands-and-social-media/adobe-icon.png",
    companyName: "Adobe",
    datePosted: "4 weeks ago",
    post: "Product Designer",
    tag1: "Part-time",
    tag2: "Junior Level",
    pay: 55,
    location: "Pune, India",
  },
  {
    
    brandLogo: "https://cdn.simpleicons.org/nvidia",
    companyName: "NVIDIA",
    datePosted: "8 days ago",
    post: "AI/ML Engineer",
    tag1: "Full-time",
    tag2: "Senior Level",
    pay: 120,
    location: "Bengaluru, India",
  },
  {
  
    brandLogo: "https://cdn.simpleicons.org/spotify",
    companyName: "Spotify",
    datePosted: "2 days ago",
    post: "Full Stack Developer",
    tag1: "Full-time",
    tag2: "Junior Level",
    pay: 60,
    location: "Mumbai, India",
  },
  {
    
    brandLogo: "https://cdn.simpleicons.org/uber/000000",
    companyName: "Uber",
    datePosted: "3 weeks ago",
    post: "Cloud Engineer",
    tag1: "Part-time",
    tag2: "Senior Level",
    pay: 90,
    location: "Bhopal, India",
  },
];

  return (

    <div className="parent">
      {jobs.map(function(elem){
        return <Card brandLogo={elem.brandLogo} companyName={elem.companyName} datePosted={elem.datePosted} post={elem.post} tag1={elem.tag1}
        tag2={elem.tag2} pay={elem.pay} location={elem.location}/>

      })}
      
    </div>
  );
};

export default App;
