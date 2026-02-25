const players = [
    "Messi - Forward - 25 - 15 - 34",
    "Ronaldo  - Forward - 30 - 10 - 38",
    "Neymar - Forward - 18 - 20 - 32",
    "De Bruyne - Midfielder - 8 - 25 - 35",
    "Kante - Midfielder - 2 - 5 - 36",
    "Van Dijk - Defender - 5 - 3 - 33",
    "Alisson - Goalkeeper - 0 - 1 - 37",
];
function reportByPosition(players) {

    console.log("BÁO CÁO HIỆU SUẤT THEO VỊ TRÍ\n");

    const grouped = players
        .map(player => {
            const [name, position, goals, assists, matches] = player.split(" - ");
            return {
                position,
                goals: Number(goals),
                assists: Number(assists),
                matches: Number(matches)
            };
        })
        .reduce((acc, player) => {
            if (!acc[player.position]) {
                acc[player.position] = {
                    count: 0,
                    totalGoals: 0,
                    totalAssists: 0,
                    totalMatches: 0
                };
            }

            acc[player.position].count += 1;
            acc[player.position].totalGoals += player.goals;
            acc[player.position].totalAssists += player.assists;
            acc[player.position].totalMatches += player.matches;

            return acc;
        }, {});

    Object.keys(grouped).forEach(position => {

        const data = grouped[position];
        const totalPerformance = data.totalGoals + data.totalAssists;
        const avgPerformance = (totalPerformance / data.totalMatches).toFixed(2);

        console.log(`${position}:\n`);
        console.log(`- Số cầu thủ: ${data.count}\n`);
        console.log(`- Tổng bàn thắng: ${data.totalGoals}\n`);
        console.log(`- Tổng kiến tạo: ${data.totalAssists}\n`);
        console.log(`- Tổng số trận: ${data.totalMatches}\n`);
        console.log(`- Trung bình hiệu suất/trận: ${avgPerformance}\n`);
        console.log("");
    });

    const totalGoalsTeam = Object.values(grouped)
        .reduce((sum, pos) => sum + pos.totalGoals, 0);

    console.log("------------------------\n");
    console.log(`Tổng bàn thắng toàn đội : ${totalGoalsTeam}`);
}