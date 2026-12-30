function isPassingGrade(score) {
    // Bug: uses assignment (=) instead of comparison (>=)
    // This overwrites score with 60, which is always truthy
    if (score = 60) {
        return true;
    }
    return false;
}

function printResult(student, score) {
    if (isPassingGrade(score)) {
        console.log(student + " passed with " + score);
    } else {
        console.log(student + " failed with " + score);
    }
}

printResult("Ali", 35);
printResult("Nigar", 88);