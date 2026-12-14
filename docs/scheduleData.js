function getBaseSchedule() {
	const ch = "Challenge";
	const pr = "Prelim";
	const sun = [`Vintage ${ch} (16-player)`, null, `Limited ${pr}`, null, `Modern ${ch} (32-player)`, null,
        `Premodern ${ch} (16-player)`, null, `plus&Legacy ${ch} (32-player)&minus`, null, `Pauper ${ch} (32-player)`, null,
		`Pioneer ${ch} (16-player)`, `plus&Vintage ${ch} (32-player)&minus`, null, `Standard ${ch} (16-player)`, `Limited ${pr}`, null,
        `Modern ${ch} (32-player)`, null, null, null, null, null];
    const mon = [null, null, null, `Limited ${pr}`, null, null,
        null, `Modern ${ch} (32-player)`, null, null, `Pauper ${ch} (32-player)`, `plus&Limited ${pr}&minus`,
		null, `Standard ${ch} (32-player)`, null, null, `Pioneer ${ch} (32-player)`, null,
        `Limited ${pr}`, `Modern ${ch} (32-player)`, null, null, null, null];
    const tues = [null, `Modern ${ch} (16-player)`, null, `Pauper ${ch} (16-player)`, null, null,
        `Legacy ${ch} (32-player)`, `plus&Limited ${pr}&minus`, null, `Premodern ${ch} (16-player)`, `plus&Standard ${ch} (32-player)&minus`, null,
		null, `Modern ${ch} (32-player)`, null, `Premodern ${ch} (16-player)`, `Limited ${pr}`, `plus&Modern ${ch} (32-player)&minus`,
        null, null, null, null, null, null];
    const wed = [`Standard ${ch} (16-player)`, null, null, null, null, `Pauper ${ch} (16-player)`,
        null, null, null, `Modern ${ch} (32-player)`, null, `Limited ${pr}`,
		null, null, `Legacy ${ch} (32-player)`, null, null, `Premodern ${ch} (16-player)`,
        `Standard ${ch} (16-player)`, null, null, `Limited ${pr}`, null, null];
    const thur = [null, null, null, `Standard ${ch} (16-player)`, null, null,
        `Modern ${ch} (32-player)`, `Limited ${pr}`, `Vintage ${ch} (32-player)`, null, null, null,
		`Pauper ${ch} (32-player)`, null, null, `Pioneer ${ch} (32-player)`, `Limited ${pr}`, `Standard ${ch} (32-player)`,
        null, null, null, null, null, null];
    const fri = [null, null, `Limited ${pr}`, null, null, null,
        `Pauper ${ch} (32-player)`, null, `Modern ${ch} (32-player)`, `plus&Limited ${ch} (32-player)&minus`, null, `Standard ${ch} (32-player)`,
		null, `Premodern ${ch} (16-player)`, null, null, `Legacy ${ch} (32-player)`, null,
        `Modern ${ch} (32-player)`, null, null, null, null, `Modern ${ch} (16-player)`];
    const sat = [null, null, `Pauper ${ch} (16-player)`, null, `Legacy ${ch} (32-player)`, null,
        `Standard ${ch} (16-player)`, null, `plus&Modern ${ch} (32-player)&minus`, null, `Vintage ${ch} (32-player)`, `plus&Limited ${ch} (32-player)&minus`,
		null, null, null, `Pioneer ${ch} (16-player)`, null, null,
        `Modern ${ch} (32-player)`, `Limited ${pr}`, `Legacy ${ch} (16-player)`, null, null, null];
	return sun.concat(mon).concat(tues).concat(wed).concat(thur).concat(fri).concat(sat);
}

function getRCQData() {
    return [
            [12, 5, {8: "Modern Showcase Qualifier (invite-only)"}],
            [12, 6, {8: "Pioneer Showcase Qualifier (invite-only)"}],
            [12, 12, {6: "Standard Showcase Qualifier (invite-only)"}],
            [12, 13, {8: "Legacy Showcase Qualifier (invite-only)"}],

            [12, 19, {7: "Limited (TRK) MOCS Showcase Open"}],
            [12, 20, {7: "Limited (TRK) MOCS Showcase Open"}],

            [12, 26, {7: "Pauper Super Qualifier"}],
            [12, 27, {7: "Legacy Super Qualifier"}],
            [12, 28, {7: "Limited (TRK) Super Qualifier"}],
            [12, 29, {7: "Modern Super Qualifier"}],
            [12, 30, {7: "Standard Super Qualifier"}],
            [12, 31, {0: "Limited (TRK) Qualifier"}],

            [1, 1, {14: "Pioneer Qualifier"}],
            [1, 9, {1: "Legacy Qualifier"}],
            [1, 10, {7: "Vintage Super Qualifier"}],
            [1, 15, {14: "Limited (TRK) Qualifier"}],
            [1, 18, {7: "Standard Qualifier"}],
            [1, 24, {1: "Pauper Qualifier"}],

            [2, 6, {1: "Modern Super Qualifier"}],
            [2, 7, {7: "Limited (NAU) Super Qualifier"}],
            [2, 13, {7: "Standard Qualifier"}],
            [2, 14, {7: "Pioneer Super Qualifier"}],
            [2, 15, {7: "Limited (NAU) Super Qualifier"}],
            [2, 26, {7: "Limited (NAU) Qualifier"}],
            [2, 28, {7: "Modern Super Qualifier"}],

            [3, 5, {14: "Limited (NAU) Super Qualifier"}],

            [3, 20, {8: "Modern Showcase Qualifier (invite-only)"}],
            [3, 21, {8: "Vintage Showcase Qualifier (invite-only)"}],
            [3, 27, {6: "Standard Showcase Qualifier (invite-only)"}],
            [3, 28, {8: "Legacy Showcase Qualifier (invite-only)"}],

            [4, 3, {7: "Limited (NAU) MOCS Showcase Open"}],
            [4, 4, {7: "Limited (NAU) MOCS Showcase Open"}],
    ].map(supplyYearAndDecrementMonth);
}

function getShowcaseData() {
    return [
        [1, 2, {8: "Vintage Showcase Challenge", 10: null}],
        [1, 3, {8: "Legacy Showcase Challenge&plus&minus"}],
        [1, 16, {8: "Modern Showcase Challenge&plus&minus"}],
        [1, 17, {8: "Standard Showcase Challenge", 15: null}],
        [1, 30, {8: "Vintage Showcase Challenge", 10: null}],
        [1, 31, {8: "Legacy Showcase Challenge&plus&minus"}],

        [2, 20, {8: "Modern Showcase Challenge&plus&minus"}],
        [2, 21, {7: "Standard Showcase Challenge", 15: null}],

        [3, 6, {8: "Modern Showcase Challenge&plus&minus"}],
        [3, 7, {8: "Standard Showcase Challenge", 15: null}],
        [3, 13, {8: "Vintage Showcase Challenge", 10: null}],
        [3, 14, {8: "Legacy Showcase Challenge&plus&minus"}],
    ].map(supplyYearAndDecrementMonth);
}

function getHackishLCQCorrections() {
    const rotating = ["Vintage", "Pauper", "Pioneer"].find(isMocsFormat) ?? "Vintage";
	const [_, lcqMonth, lcqDay] = getLCQStartDate();
    return [
        [lcqDay, 11, "Modern"],
        [lcqDay, 19, "Standard"],

        [lcqDay + 1, 0, "Modern"],
        [lcqDay + 1, 4, "Legacy"],
        [lcqDay + 1, 8, "Standard"],
        [lcqDay + 1, 12, rotating],
        [lcqDay + 1, 16, "Modern"],
        [lcqDay + 1, 20, "Legacy"],

        [lcqDay + 2, 0, "Standard"],
        [lcqDay + 2, 4, rotating],
        [lcqDay + 2, 8, "Modern"],
        [lcqDay + 2, 12, "Legacy"],
        [lcqDay + 2, 16, rotating],
        [lcqDay + 2, 20, "Standard"],

        [lcqDay + 3, 0, rotating],
        [lcqDay + 3, 4, "Legacy"]
    ].map(data => [ lcqMonth + 1, ...data.slice(0) ]).map(supplyYearAndDecrementMonth); // a beautiful game
}

function getCubeEvents() {
    return [
            // [
            //     [ [12, 23], [12, 24], [12, 25], [12, 26], [12, 27], [12, 28], [12, 29], [12, 30], [12, 31],
            //         [1, 1], [1, 2], [1, 3], [1, 4], [1, 5], [1, 6] ],
            //     [ 6.5, 10.5, 14.5 ]
            // ],
            // [
            //     [ [1, 7], [1, 8], [1, 9], [1, 10], [1, 11], [1, 12], [1, 13] ],
            //     [ 10.5, 14.5 ]
            // ]
        ].map(([dates, times]) => [dates.map(supplyYearAndDecrementMonth), times]);
}

function getCubeEndTimestamp() {
  return new Date(Date.UTC(2026, 0, 13, 22, 30)).valueOf();
}

function getVegasQualifiers() {
    return [
        // [
        //     [ [ 8, 3 ] ],
        //     [ 9.5, 13.5 ]
        // ],
        // [
        //     [ [ 8, 17 ] ],
        //     [ 9.5 ]
        // ],
        // [
        //     [ [ 8, 24 ] ],
        //     [ 9.5 ]
        // ],
        // [
        //     [ [ 8, 31 ] ],
        //     [ 9.5 ]
        // ],
        // [
        //     [ [ 9, 7 ] ],
        //     [ 9.5 ]
        // ],
        // [
        //     [ [ 9, 21 ] ],
        //     [ 9.5 ]
        // ],
        // [
        //     [ [ 9, 28 ] ],
        //     [ 9.5 ]
        // ]
    ].map(([dates, times]) => [dates.map(supplyYearAndDecrementMonth), times]);
}

function getInferredYear(today, proposedMonth) {
    const currentYear = today.getFullYear();
    const currentMonth = today.getMonth() + 1;
    if (proposedMonth - currentMonth > 5) {
        return currentYear - 1;
    } else if (currentMonth - proposedMonth > 5) {
        return currentYear + 1;
    }
    return currentYear;
}

function supplyYearAndDecrementMonth(data) {
    return [getInferredYear(new Date(), data[0]), data[0] - 1, ...data.slice(1)];
}

// this year's and next year's, since a season that starts in December can be browsed into next March
function getDSTDates() {
	const thisYear = new Date().getFullYear();
	return [thisYear, thisYear + 1].flatMap(year => [
		new Date(year, 2, 8 + ((7 - new Date(year, 2, 1).getDay()) % 7)),
		new Date(year, 10, 1 + ((7 - new Date(year, 10, 1).getDay()) % 7))
	]);
}

function getLCQStartDate() {
    return supplyYearAndDecrementMonth([3, 14]);
}
