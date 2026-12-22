const SOLUTIONS_DIR = './snm-daily-solutions/';

const getTodayIsoDate = () => {
    const today = new Date();
    const year = today.getFullYear();
    const month = String(today.getMonth() + 1).padStart(2, '0');
    const day = String(today.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
};

const getSolutionsFileName = (year) => {
    if (year === 2026 || year === 2027) {
        return 'daily-solutions-2026-12_2027.json';
    }
    return `daily-solutions-${year}.json`;
};

export const readTodaysSolutions = async () => {
    const today = getTodayIsoDate();
    const year = Number(today.slice(0, 4));
    const response = await fetch(`${SOLUTIONS_DIR}${getSolutionsFileName(year)}`);

    if (!response.ok) {
        throw new Error(`Could not load solutions for ${today}`);
    }

    const solutionsByDate = await response.json();
    return solutionsByDate[today] ?? [];
};

document.getElementById("spoil-button")?.addEventListener("click", async () => {
    const solutions = await readTodaysSolutions();
    const solutionsString = solutions.reduce((str, solution, index) => str + (index + 1) + ': ' + solution + "\n", '')

    document.getElementById('solutions-p').innerText = 'solutions for ' + getTodayIsoDate() + ':\n' + solutionsString;
});
