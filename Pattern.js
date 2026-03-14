let n = 8;

for (let i = 1; i <= n; i++) {
    let line = "";

    for (let j = 1; j <= 3; j++) {

        if (i == 1 && j == 1) {
            line += "*";
        }
        else if (i == 2 && (j == 1 || j == 2)) {
            line += "* ";
        }
        else if (i > 2 && i < n-1) {
            if (j == 1 || j == 3) {
                line += "* ";
            } else {
                line += "  ";
            }
        }
        else if (i == n-1 && (j == 1 || j == 2)) {
            line += "* ";
        }
        else if (i == n && j == 1) {
            line += "*";
        }

    }

    console.log(line);
}