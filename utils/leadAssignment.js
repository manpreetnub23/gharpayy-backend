const agents = ["Anita Desai", "Priya Sharma", "Rahul Verma", "Vikram Singh"];

let currentIndex = 0;

export const assignLead = () => {
	const agent = agents[currentIndex];

	currentIndex = (currentIndex + 1) % agents.length;

	return agent;
};
