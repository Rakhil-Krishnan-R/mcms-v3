function generateTeamCodes(prefix, count) {
    const codes = [];
    const pad = Math.max(2, String(count).length);
    for (let i = 1; i <= count; i++) {
        const num = String(i).padStart(pad, "0");
        codes.push(`${prefix}${num}`);
    }
    return codes;
}
module.exports = { generateTeamCodes };
