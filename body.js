const people = [
  {
    name: "Ethan Brown",
    picture: "https://randomuser.me/api/portraits/men/11.jpg",
    description: "Frontend Developer who builds clean UI and smooth interactions."
  },
  {
    name: "Mia Patel",
    picture: "https://randomuser.me/api/portraits/women/21.jpg",
    description: "UI/UX Designer focused on user-friendly, accessible product experiences."
  },
  {
    name: "Ryan Chen",
    picture: "https://randomuser.me/api/portraits/men/32.jpg",
    description: "Backend Engineer specializing in APIs and scalable backend systems."
  },
  {
    name: "Sofia Martinez",
    picture: "https://randomuser.me/api/portraits/women/44.jpg",
    description: "Product Manager who aligns team vision and ensures product growth."
  },
  {
    name: "Liam Johnson",
    picture: "https://randomuser.me/api/portraits/men/53.jpg",
    description: "Mobile App Developer experienced with React Native and Flutter."
  },
  {
    name: "Amara Singh",
    picture: "https://randomuser.me/api/portraits/women/67.jpg",
    description: "Data Analyst who transforms raw data into actionable insights."
  },
  {
    name: "Noah Williams",
    picture: "https://randomuser.me/api/portraits/men/77.jpg",
    description: "DevOps Engineer who automates workflows and manages cloud deployments."
  }
];
let sum = 0;
people.forEach(element => {
    sum += ` <div id="card">
              <img src="${element.picture}" alt=""> 
           <h2>${element.name}</h2>
           <p><b>${element.description}</b></p>
        </div>`;

});
let main = document.querySelector('main');

main.innerHTML = sum;