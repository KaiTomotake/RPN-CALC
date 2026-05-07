costumes "assets/blank.svg";

var i;
var j;
var break_flag;
var number;
var continue_flag;

list stack;
list polish;

onflag {
    delete stack;
    delete polish;
    ask "Please enter the formula.";
    i = 1;
    number = "";
    repeat length answer() {
        j = 0;
        break_flag = 0;
        continue_flag = 0;
        until break_flag != 0 or j >= 10 {
            if answer()[i] == j {
                break_flag = 1;
                continue_flag = 1;
                number &= j;
            }
            j++;
        }
        if continue_flag == 0 {
            if number != "" {
                add number to polish;
                number = "";
            }
            if answer()[i] == "+" or answer()[i] == "-" {
                until length stack == 0 or stack[length stack] == "(" {
                    add stack[length stack] to polish;
                    delete stack[length stack];
                }
                add answer()[i] to stack;
            } elif answer()[i] == "*" or answer()[i] == "/" {
                until length stack == 0 or stack[length stack] == "(" or stack[length stack] == "+" or stack[length stack] == "-" {
                    add stack[length stack] to polish;
                    delete stack[length stack];
                }
                add answer()[i] to stack;
            } elif answer()[i] == "(" {
                add "(" to stack;
            } elif answer()[i] == ")" {
                until stack[length stack] == "(" {
                    add stack[length stack] to polish;
                    delete stack[length stack];
                }
                delete stack[length stack];
            } else {
                say "Syntax error.", 2;
                stop_all;
            }
        }
        i++;
    }
    add number to polish;
    until length stack == 0 {
        if stack[length stack] == "(" or stack[length stack] == ")" {
            say "Unbalanced parentheses.", 2;
            stop_all;
        } else {
            add stack[length stack] to polish;
            delete stack[length stack];
        }
    }
    until length stack == 1 and length polish == 0 {
        i = 0;
        continue_flag = 0;
        repeat 100 {
            if polish[1] == i {
                add polish[1] to stack;
                delete polish[1];
                continue_flag = 1;
            }
            i++;
        }
        if continue_flag == 0 {
            if length stack > 1 {
                if polish[1] == "+" {
                    add stack[length stack] + stack[length stack - 1] to stack;
                } elif polish[1] == "-" {
                    add stack[length stack] - stack[length stack - 1] to stack;
                } elif polish[1] == "*" {
                    add stack[length stack] * stack[length stack - 1] to stack;
                } elif polish[1] == "/" {
                    add stack[length stack] / stack[length stack - 1] to stack;
                }
            } else {
                say "Syntax error.", 2;
                stop_all;  
            }
            delete stack[length stack - 1];
            delete stack[length stack - 1];
            delete polish[1];
        }
    }
    say "answer is " & stack[1];
}
