function tossCoin() {
    return Math.random() < 0.5 ? "H" : "T";
}

function getRandomNumber(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

function guessBattingOrBowling() {
    return Math.random() < 0.5 ? "B" : "b";
}

function user_handleDraw(_score_1, _score_2) {
    alert("Match ended in a draw! Starting super over...");
    let superOver1 = Batting(undefined, 1);
    alert(`You scored ${superOver1} in super over`);
    alert(`You need to keep the opponent's score under ${superOver1 + 1} to win`);
    let superOver2 = Bowling(superOver1, 1);
    return { superOver1, superOver2 };
}

function SmartCrick_handleDraw(_score_2, _score_1) {
    alert("Match ended in a draw! Starting super over...");
    let superOver2 = Bowling(undefined, 1);
    alert(`Smartcrick scored ${superOver2} in super over`);
    alert(`You need ${superOver2 + 1} runs to win in super over`);
    let superOver1 = Batting(superOver2, 1);
    return { superOver1, superOver2 };
}

function Batting(targetScore, customOvers) {
    let localbatsmen = batsmen;
    let currentScore = 0;
    let overToPlay = customOvers || over;
    End:
    for (let i = 0; i < overToPlay; i++) {
        for (let j = 1; j <= 6; j++) {
            const randomNumber = getRandomNumber(1, 6);
            alert(`SmartCrick is bowling (${i}.${j}): `);
            console.log(`Generated number is ${randomNumber}`);
            let run = parseInt(prompt(`Enter your run (1-6) for ${i}.${j}:`));

            if (isNaN(run) || run < 1 || run > 6) {
                alert("Invalid input! Enter a number between 1 and 6.");
                j--;
                continue;
            }

            if (run !== randomNumber) {
                currentScore += run;
                alert(`You scored! Current score: ${currentScore}`);

                // Check if chasing and target reached
                if (targetScore !== undefined && currentScore > targetScore) {
                    alert(`Congratulations! You won the match by ${Math.abs(batsmen - localbatsmen)} wickets and by ${Math.abs(targetScore - currentScore + 1)}runs.`);
                    break End;
                }
            }
            else {
                localbatsmen--;
                if (batsmen === 1) {
                    alert("You're out!");
                    if (targetScore !== undefined && currentScore < targetScore) {
                        alert(`Better luck next time! You lost the match by ${Math.abs(targetScore - currentScore + 1)} run`);
                        break End;
                    }
                    else if (targetScore !== undefined && targetScore === currentScore) {
                        user_handleDraw(currentScore, targetScore);
                    }
                    return currentScore;
                }
                else {
                    alert(`You're out! Remaining batsmen: ${localbatsmen}`);

                    if (localbatsmen === 0) {
                        alert(`All out! `);
                        if (targetScore !== undefined && currentScore < targetScore) {
                            alert(`Better luck next time! You lost the match by ${Math.abs(targetScore - currentScore + 1)} run`);
                            break End;
                        }
                        else if (targetScore !== undefined && targetScore === currentScore) {
                            user_handleDraw(currentScore, targetScore);
                        }
                        return currentScore;
                    }
                }
            }
        }
    }
    if (targetScore !== undefined && currentScore === targetScore) {
        user_handleDraw(currentScore, targetScore);
    }
    return currentScore;
}

function Bowling(targetScore, customOvers) {
    let localbatsmen = batsmen;
    let currentScore = 0;
    let overToPlay = customOvers || over;
    End:
    for (let i = 0; i < overToPlay; i++) {
        for (let j = 1; j <= 6; j++) {
            const smartGenerated = getRandomNumber(1, 6);
            alert(`Bowling for SmartCrick (${i}.${j}): `);
            console.log(`Generated number is ${smartGenerated}`);
            let run = parseInt(prompt(`Enter your ball (1-6) for ${i}.${j}:`));

            if (isNaN(run) || run < 1 || run > 6) {
                alert("Invalid input! Enter a number between 1 and 6.");
                j--;
                continue;
            }

            if (run !== smartGenerated) {
                currentScore += smartGenerated;
                alert(`SmartCrick scored! Current score: ${currentScore}`);

                // Check if chasing and target reached
                if (targetScore !== undefined && currentScore > targetScore) {
                    alert(`Better luck next time! You lost the match by ${Math.abs(targetScore - currentScore + 1)} run.`);
                    break End;
                }
            }
            else {
                localbatsmen--;
                if (batsmen === 1) {
                    alert("Smartcrick is out!");
                    if (targetScore !== undefined && currentScore < targetScore) {
                        alert(`Congratulations! You won the match by ${Math.abs(targetScore - currentScore + 1)} run`);
                        break End;
                    }
                    else if (targetScore !== undefined && targetScore === currentScore) {
                        SmartCrick_handleDraw(targetScore, currentScore);
                    }
                    return currentScore;
                }
                else {
                    alert(`You got a wicket! Remaining batsmen: ${localbatsmen}`);

                    if (localbatsmen === 0) {
                        alert(`All out! `);
                        if (targetScore !== undefined && currentScore < targetScore) {
                            alert(`Congratulations! You won the match by ${Math.abs(batsmen - localbatsmen)} wickets and by ${Math.abs(targetScore - currentScore + 1)} run`);
                            break End;
                        }
                        else if (targetScore !== undefined && targetScore === currentScore) {
                            SmartCrick_handleDraw(targetScore, currentScore);
                        }
                        return currentScore;
                    }
                }
            }
        }
    }
    if (targetScore !== undefined && currentScore === targetScore) {
        SmartCrick_handleDraw(targetScore, currentScore);
    }
    return currentScore;
}

alert("Welcome to Wicket Wars");

let score1 = 0;
let score2 = 0;
let over = parseInt(prompt("Select number of overs:"));
let batsmen = parseInt(prompt("Select number of batsman:"));

if (isNaN(over) || over <= 0 || isNaN(batsmen) || batsmen <= 0) {
    alert("Invalid input. Please enter positive numbers for both overs and batsmen.");
    throw new Error("Invalid input");
}

let a = prompt("make a toss...head(H) or tail(T):");
let result = tossCoin();

if (a === result) {
    alert("You won the toss!");
    const choice = prompt("Select batting (B) or bowling (b):");
    if (choice === "B") {
        score1 = Batting();
        alert(`End of innings. Final score: ${score1}`);
        alert(`You need to keep the opponent's score under ${score1 + 1} to win`);
        score2 = Bowling(score1);
    }
    else if (choice === "b") {
        score2 = Bowling();
        alert(`End of innings. Final score: ${score2}`);
        alert(`You need ${score2 + 1} runs to win`);
        score1 = Batting(score2);
    }
    else {
        alert("Invalid choice. Please select 'B' or 'b'.");
    }
}
else {
    alert(`You lost! Coin toss was: ${result}`);
    const result1 = guessBattingOrBowling();
    if (result1 === "B") {
        alert("SmartCrick selected for: batting");
        score2 = Bowling();
        alert(`End of innings. Final score: ${score2}`);
        alert(`You need ${score2 + 1} runs to win`);
        score1 = Batting(score2);
    }
    else if (result1 === "b") {
        alert("SmartCrick selected for: bowling");
        score1 = Batting();
        alert(`End of innings. Final score: ${score1}`);
        alert(`You need to keep the opponent's score under ${score1 + 1} to win`);
        score2 = Bowling(score1);
    }
    else {
        alert("Invalid choice. Please select 'B' for batting or 'b' for bowling.");
    }
}