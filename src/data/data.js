
export const CaseData = [
  {
    id: 1,
    type: "Accident",
    city: "New York",
    description: "A car accident occurred on the highway.",
    severity: "High",
    status: "Open",
    assignedOfficer: "Officer Smith",
  },
  {
    id: 2,
    type: "Fire",
    city: "Los Angeles",
    description: "Residential building fire reported downtown.",
    severity: "High",
    status: "In Progress",
    assignedOfficer: "Officer Johnson",
  },
  {
    id: 3,
    type: "Flood",
    city: "Miami",
    description: "Heavy rainfall caused street flooding.",
    severity: "Medium",
    status: "Open",
    assignedOfficer: "Officer Davis",
  },
  {
    id: 4,
    type: "Medical Emergency",
    city: "Chicago",
    description: "Medical emergency reported in public park.",
    severity: "High",
    status: "Resolved",
    assignedOfficer: "Officer Martinez",
  },
  {
    id: 5,
    type: "Fire",
    city: "Houston",
    description: "Gas leak detected in commercial building.",
    severity: "High",
    status: "In Progress",
    assignedOfficer: "Officer Brown",
  },
  {
    id: 6,
    type: "Storm",
    city: "Dallas",
    description: "Severe storm caused property damage.",
    severity: "Medium",
    status: "Open",
    assignedOfficer: "Officer Wilson",
  },
  {
    id: 7,
    type: "Rescue",
    city: "Phoenix",
    description: "Rescue team dispatched for trapped individual.",
    severity: "High",
    status: "In Progress",
    assignedOfficer: "Officer Taylor",
  },
  {
    id: 8,
    type: "Fire",
    city: "Philadelphia",
    description: "Hazardous material spill reported in factory.",
    severity: "High",
    status: "Open",
    assignedOfficer: "Officer Anderson",
  },
  {
    id: 9,
    type: "Fire",
    city: "San Antonio",
    description: "Major power outage affecting multiple districts.",
    severity: "Low",
    status: "Resolved",
    assignedOfficer: "Officer Thomas",
  },
  {
    id: 10,
    type: "Flood",
    city: "San Diego",
    description: "Partial building collapse reported downtown.",
    severity: "High",
    status: "In Progress",
    assignedOfficer: "Officer Moore",
  }
];


export const OfficersData = [
  {
    id: 1,
    name: "John Smith",
    rank: "Sergeant",
    specialization: "Traffic Enforcement",
    status: "Active",
    assignedCases: [1]
  },
  {
    id: 2,
    name: "Michael Johnson",
    rank: "Lieutenant",
    specialization: "Fire Response",
    status: "Active",
    assignedCases: [2, 5]
  },
  {
    id: 3,
    name: "David Williams",
    rank: "Captain",
    specialization: "Rescue Operations",
    status: "On Leave",
    assignedCases: []
  },
  {
    id: 4,
    name: "Robert Brown",
    rank: "Major",
    specialization: "Flood Response",
    status: "Active",
    assignedCases: [3]
  },
  {
    id: 5,
    name: "James Davis",
    rank: "Lieutenant",
    specialization: "Medical Emergency",
    status: "Active",
    assignedCases: [4]
  },
  {
    id: 6,
    name: "William Miller",
    rank: "Sergeant",
    specialization: "Hazardous Materials",
    status: "Inactive",
    assignedCases: []
  },
  {
    id: 7,
    name: "Joseph Wilson",
    rank: "Captain",
    specialization: "Storm Response",
    status: "Active",
    assignedCases: [6, 7]
  },
  {
    id: 8,
    name: "Charles Moore",
    rank: "Lieutenant",
    specialization: "Urban Rescue",
    status: "Active",
    assignedCases: [8]
  },
  {
    id: 9,
    name: "Thomas Taylor",
    rank: "Sergeant",
    specialization: "Traffic Enforcement",
    status: "On Leave",
    assignedCases: []
  },
  {
    id: 10,
    name: "Christopher Anderson",
    rank: "Major",
    specialization: "Fire Response",
    status: "Active",
    assignedCases: [10]
  }
];