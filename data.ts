
export const TEAM_DATA: Record<string, {
  shortName: string;
  color: string;
  secondaryColor: string;
  homeGround: string;
  titles: number[];
  squad: {
    batters: string[];
    bowlers: string[];
    allRounders: string[];
    keepers: string[];
  }
}> = {
  'Chennai Super Kings': {
    shortName: 'CSK',
    color: '#FDB913',
    secondaryColor: '#0081E9',
    homeGround: 'MA Chidambaram Stadium, Chennai',
    titles: [2010, 2011, 2018, 2021, 2023],
    squad: {
      batters: ['Ruturaj Gaikwad', 'Ajinkya Rahane', 'Shaik Rasheed', 'Sameer Rizvi'],
      bowlers: ['Matheesha Pathirana', 'Maheesh Theekshana', 'Mustafizur Rahman', 'Deepak Chahar', 'Tushar Deshpande', 'Mukesh Choudhary', 'Simarjeet Singh', 'Prashant Solanki'],
      allRounders: ['Ravindra Jadeja', 'Daryl Mitchell', 'Mitchell Santner', 'Moeen Ali', 'Shivam Dube', 'Rachin Ravindra', 'Nishant Sindhu'],
      keepers: ['MS Dhoni', 'Devon Conway', 'Avanish Rao Aravelly']
    }
  },
  'Mumbai Indians': {
    shortName: 'MI',
    color: '#004BA0',
    secondaryColor: '#D1AB3E',
    homeGround: 'Wankhede Stadium, Mumbai',
    titles: [2013, 2015, 2017, 2019, 2020],
    squad: {
      batters: ['Rohit Sharma', 'Suryakumar Yadav', 'Tim David', 'Dewald Brevis', 'Nehal Wadhera'],
      bowlers: ['Jasprit Bumrah', 'Gerald Coetzee', 'Dilshan Madushanka', 'Jason Behrendorff', 'Akash Madhwal', 'Piyush Chawla', 'Nuwan Thushara', 'Anshul Kamboj'],
      allRounders: ['Hardik Pandya', 'Mohammad Nabi', 'Romario Shepherd', 'Shams Mulani', 'Naman Dhir'],
      keepers: ['Ishan Kishan', 'Vishnu Vinod']
    }
  },
  'Royal Challengers Bengaluru': {
    shortName: 'RCB',
    color: '#2B2A29',
    secondaryColor: '#D1AB3E',
    homeGround: 'M. Chinnaswamy Stadium, Bengaluru',
    titles: [],
    squad: {
      batters: ['Virat Kohli', 'Faf du Plessis', 'Rajat Patidar', 'Saurav Chauhan'],
      bowlers: ['Mohammed Siraj', 'Alzarri Joseph', 'Lockie Ferguson', 'Yash Dayal', 'Reece Topley', 'Vijaykumar Vyshak', 'Akash Deep', 'Karn Sharma', 'Mayank Dagar'],
      allRounders: ['Glenn Maxwell', 'Cameron Green', 'Will Jacks', 'Mahipal Lomror', 'Manoj Bhandage', 'Swapnil Singh'],
      keepers: ['Dinesh Karthik', 'Anuj Rawat']
    }
  },
  'Kolkata Knight Riders': {
    shortName: 'KKR',
    color: '#3A225D',
    secondaryColor: '#D1AB3E',
    homeGround: 'Eden Gardens, Kolkata',
    titles: [2012, 2014, 2024],
    squad: {
      batters: ['Shreyas Iyer', 'Rinku Singh', 'Nitish Rana', 'Angkrish Raghuvanshi', 'Manish Pandey'],
      bowlers: ['Mitchell Starc', 'Varun Chakaravarthy', 'Sunil Narine', 'Suyash Sharma', 'Chetan Sakariya', 'Harshit Rana', 'Vaibhav Arora', 'Gus Atkinson'],
      allRounders: ['Andre Russell', 'Venkatesh Iyer', 'Ramandeep Singh', 'Sherfane Rutherford'],
      keepers: ['Phil Salt', 'KS Bharat']
    }
  },
  'Delhi Capitals': {
    shortName: 'DC',
    color: '#00008B',
    secondaryColor: '#EF1B23',
    homeGround: 'Arun Jaitley Stadium, Delhi',
    titles: [],
    squad: {
      batters: ['David Warner', 'Prithvi Shaw', 'Yash Dhull', 'Swastik Chikara'],
      bowlers: ['Anrich Nortje', 'Kuldeep Yadav', 'Ishant Sharma', 'Khaleel Ahmed', 'Mukesh Kumar', 'Jhye Richardson', 'Pravin Dubey', 'Rasikh Dar'],
      allRounders: ['Axar Patel', 'Mitchell Marsh', 'Lalit Yadav', 'Sumit Kumar'],
      keepers: ['Rishabh Pant', 'Abishek Porel', 'Shai Hope', 'Tristan Stubbs', 'Kumar Kushagra']
    }
  },
  'Gujarat Titans': {
    shortName: 'GT',
    color: '#1B2133',
    secondaryColor: '#D1AB3E',
    homeGround: 'Narendra Modi Stadium, Ahmedabad',
    titles: [2022],
    squad: {
      batters: ['Shubman Gill', 'David Miller', 'Kane Williamson', 'Sai Sudharsan', 'Abhinav Manohar'],
      bowlers: ['Rashid Khan', 'Mohammed Shami', 'Spencer Johnson', 'Joshua Little', 'Mohit Sharma', 'Kartik Tyagi', 'Umesh Yadav', 'Noor Ahmad', 'R Sai Kishore'],
      allRounders: ['Rahul Tewatia', 'Azmatullah Omarzai', 'Vijay Shankar', 'Shahrukh Khan'],
      keepers: ['Wriddhiman Saha', 'Matthew Wade', 'Robin Minz']
    }
  },
  'Lucknow Super Giants': {
    shortName: 'LSG',
    color: '#0057E7',
    secondaryColor: '#D1AB3E',
    homeGround: 'BRSABV Ekana Stadium, Lucknow',
    titles: [],
    squad: {
      batters: ['Devdutt Padikkal', 'Ayush Badoni', 'Ashton Turner'],
      bowlers: ['Ravi Bishnoi', 'Naveen-ul-Haq', 'Mark Wood', 'Amit Mishra', 'Mayank Yadav', 'Shivam Mavi', 'Yash Thakur', 'Mohsin Khan'],
      allRounders: ['Marcus Stoinis', 'Krunal Pandya', 'Kyle Mayers', 'Deepak Hooda', 'David Willey', 'K Gowtham', 'Prerak Mankad'],
      keepers: ['KL Rahul', 'Quinton de Kock', 'Nicholas Pooran']
    }
  },
  'Rajasthan Royals': {
    shortName: 'RR',
    color: '#EA1A85',
    secondaryColor: '#254AA5',
    homeGround: 'Sawai Mansingh Stadium, Jaipur',
    titles: [2008],
    squad: {
      batters: ['Yashasvi Jaiswal', 'Shimron Hetmyer', 'Rovman Powell', 'Shubham Dubey'],
      bowlers: ['Yuzvendra Chahal', 'Trent Boult', 'Ravichandran Ashwin', 'Avesh Khan', 'Adam Zampa', 'Prasidh Krishna', 'Navdeep Saini', 'Sandeep Sharma', 'Nandre Burger'],
      allRounders: ['Riyan Parag', 'Abid Mushtaq'],
      keepers: ['Sanju Samson', 'Jos Buttler', 'Dhruv Jurel', 'Tom Kohler-Cadmore', 'Kunal Rathore']
    }
  },
  'Punjab Kings': {
    shortName: 'PBKS',
    color: '#DD1F2D',
    secondaryColor: '#D1AB3E',
    homeGround: 'PCA IS Bindra Stadium, Mohali',
    titles: [],
    squad: {
      batters: ['Shikhar Dhawan', 'Rilee Rossouw', 'Atharva Taide', 'Harpreet Singh Bhatia', 'Shivam Singh', 'Vishwanath Singh'],
      bowlers: ['Kagiso Rabada', 'Arshdeep Singh', 'Harshal Patel', 'Nathan Ellis', 'Rahul Chahar', 'Vidwath Kaverappa', 'Harpreet Brar'],
      allRounders: ['Sam Curran', 'Liam Livingstone', 'Sikandar Raza', 'Rishi Dhawan', 'Chris Woakes', 'Ashutosh Sharma'],
      keepers: ['Jonny Bairstow', 'Prabhsimran Singh', 'Jitesh Sharma']
    }
  },
  'Sunrisers Hyderabad': {
    shortName: 'SRH',
    color: '#FF822E',
    secondaryColor: '#000000',
    homeGround: 'Rajiv Gandhi Intl. Stadium, Hyderabad',
    titles: [2016],
    squad: {
      batters: ['Travis Head', 'Mayank Agarwal', 'Rahul Tripathi', 'Anmolpreet Singh'],
      bowlers: ['Pat Cummins', 'Bhuvneshwar Kumar', 'T Natarajan', 'Umran Malik', 'Fazalhaq Farooqi', 'Mayank Markande', 'Jaydev Unadkat', 'Wanindu Hasaranga', 'Jhathavedh Subramanyan'],
      allRounders: ['Abhishek Sharma', 'Aiden Markram', 'Marco Jansen', 'Shahbaz Ahmed', 'Washington Sundar', 'Sanvir Singh', 'Nitish Kumar Reddy'],
      keepers: ['Heinrich Klaasen', 'Upendra Yadav']
    }
  },
  'Deccan Chargers': {
    shortName: 'DCH',
    color: '#002E5D',
    secondaryColor: '#F58020',
    homeGround: 'Rajiv Gandhi Intl. Stadium, Hyderabad',
    titles: [2009],
    squad: { batters: [], bowlers: [], allRounders: [], keepers: [] }
  },
  'Delhi Daredevils': {
    shortName: 'DD',
    color: '#00008B',
    secondaryColor: '#EF1B23',
    homeGround: 'Arun Jaitley Stadium, Delhi',
    titles: [],
    squad: { batters: [], bowlers: [], allRounders: [], keepers: [] }
  },
  'Kings XI Punjab': {
    shortName: 'KXIP',
    color: '#DD1F2D',
    secondaryColor: '#D1AB3E',
    homeGround: 'PCA IS Bindra Stadium, Mohali',
    titles: [],
    squad: { batters: [], bowlers: [], allRounders: [], keepers: [] }
  },
  'Rising Pune Supergiant': {
    shortName: 'RPS',
    color: '#D11D55',
    secondaryColor: '#FBAF0E',
    homeGround: 'Maharashtra Cricket Association Stadium, Pune',
    titles: [],
    squad: { batters: [], bowlers: [], allRounders: [], keepers: [] }
  },
  'Gujarat Lions': {
    shortName: 'GL',
    color: '#F96C10',
    secondaryColor: '#002E5D',
    homeGround: 'Saurashtra Cricket Association Stadium, Rajkot',
    titles: [],
    squad: { batters: [], bowlers: [], allRounders: [], keepers: [] }
  },
  'Pune Warriors India': {
    shortName: 'PWI',
    color: '#00839D',
    secondaryColor: '#D1AB3E',
    homeGround: 'Maharashtra Cricket Association Stadium, Pune',
    titles: [],
    squad: { batters: [], bowlers: [], allRounders: [], keepers: [] }
  },
  'Kochi Tuskers Kerala': {
    shortName: 'KTK',
    color: '#FF6600',
    secondaryColor: '#7C00CC',
    homeGround: 'Jawaharlal Nehru Stadium, Kochi',
    titles: [],
    squad: { batters: [], bowlers: [], allRounders: [], keepers: [] }
  }
};

export const VENUE_STATS: Record<string, {
  avgFirstInnings: number;
  highestTotal: string;
  paceVsSpin: string;
  boundarySize: string;
}> = {
  'Wankhede Stadium, Mumbai': {
    avgFirstInnings: 172,
    highestTotal: '235/1 (RCB vs MI)',
    paceVsSpin: 'Pace Friendly (Early), Great for Batting',
    boundarySize: 'Small (Short boundaries)'
  },
  'M. Chinnaswamy Stadium, Bengaluru': {
    avgFirstInnings: 180,
    highestTotal: '263/5 (RCB vs PWI)',
    paceVsSpin: 'Batters Paradise, High Altitude (Ball flies)',
    boundarySize: 'Very Small'
  },
  'MA Chidambaram Stadium, Chennai': {
    avgFirstInnings: 160,
    highestTotal: '246/5 (CSK vs RR)',
    paceVsSpin: 'Spin Friendly (Grippy, Dry)',
    boundarySize: 'Large'
  },
  'Narendra Modi Stadium, Ahmedabad': {
    avgFirstInnings: 175,
    highestTotal: '233/3 (GT vs MI)',
    paceVsSpin: 'Balanced, Huge Dimensions',
    boundarySize: 'Very Large'
  },
  'Eden Gardens, Kolkata': {
    avgFirstInnings: 178,
    highestTotal: '272/7 (KKR vs DC)',
    paceVsSpin: 'Pace (Bounce) and Good Batting surface',
    boundarySize: 'Medium'
  },
  'Arun Jaitley Stadium, Delhi': {
    avgFirstInnings: 165,
    highestTotal: '266/7 (SRH vs DC)',
    paceVsSpin: 'Slow and Low, Spin Advantage',
    boundarySize: 'Small'
  }
};
