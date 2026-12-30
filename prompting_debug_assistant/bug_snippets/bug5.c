#include <stdio.h>

float divide_numbers(int a, int b) {
    // Bug: integer division happens before converting to float
    // e.g., 5 / 2 becomes 2, then returned as 2.00 instead of 2.50
    float result = a / b;
    return result;
}

int main(void) {
    int x = 5;
    int y = 2;

    float answer = divide_numbers(x, y);
    printf("%d / %d = %.2f\n", x, y, answer);
    return 0;
}